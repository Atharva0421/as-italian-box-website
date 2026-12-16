/**
 * Lightweight, dependency-free QR Code generator (Byte mode UTF-8, Versions 1-16)
 * Based on ISO/IEC 18004 (Model 2).
 */
(function (root) {
  "use strict";

  var EXP = new Uint8Array(512);
  var LOG = new Uint8Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      EXP[j] = EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(ecLen) {
    var poly = [1];
    for (var i = 0; i < ecLen; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsCompute(data, ecLen) {
    var gen = rsGeneratorPoly(ecLen);
    var res = new Array(ecLen).fill(0);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ res[0];
      res.shift();
      res.push(0);
      if (factor !== 0) {
        for (var j = 0; j < ecLen; j++) {
          res[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return res;
  }

  // EC Level M (00) table for versions 1..16: [totalDataBytes, ecBytesPerBlock, g1Blocks, g1Data, g2Blocks, g2Data]
  var EC_M_TABLE = [
    null,
    [16, 10, 1, 16, 0, 0],
    [28, 16, 1, 28, 0, 0],
    [44, 26, 1, 44, 0, 0],
    [64, 18, 2, 32, 0, 0],
    [86, 24, 2, 43, 0, 0],
    [108, 16, 4, 27, 0, 0],
    [124, 18, 4, 31, 0, 0],
    [154, 22, 2, 38, 2, 39],
    [182, 22, 3, 36, 2, 37],
    [216, 26, 4, 43, 1, 44],
    [254, 30, 1, 50, 4, 51],
    [290, 22, 6, 36, 2, 37],
    [334, 22, 8, 37, 1, 38],
    [365, 24, 4, 40, 5, 41],
    [415, 24, 5, 41, 5, 42],
    [453, 28, 7, 45, 3, 46]
  ];

  // EC Level Q (11) table for versions 1..16
  var EC_Q_TABLE = [
    null,
    [13, 13, 1, 13, 0, 0],
    [22, 22, 1, 22, 0, 0],
    [34, 18, 2, 17, 0, 0],
    [48, 26, 2, 24, 0, 0],
    [62, 18, 2, 15, 2, 16],
    [76, 24, 4, 19, 0, 0],
    [88, 18, 2, 14, 4, 15],
    [110, 22, 4, 18, 2, 19],
    [132, 20, 4, 16, 4, 17],
    [154, 24, 6, 19, 2, 20],
    [180, 28, 4, 22, 4, 23],
    [206, 26, 4, 20, 6, 21],
    [244, 24, 8, 20, 4, 21],
    [261, 20, 11, 16, 5, 17],
    [295, 30, 5, 24, 7, 25],
    [325, 24, 15, 19, 2, 20]
  ];

  var ALIGN_POS = [
    null,
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74]
  ];

  function encodeUtf8(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  function pickVersion(byteLen, ecLevel) {
    var table = ecLevel === "Q" ? EC_Q_TABLE : EC_M_TABLE;
    for (var v = 1; v < table.length; v++) {
      var cap = table[v][0];
      var countBits = v <= 9 ? 8 : 16;
      var neededBits = 4 + countBits + byteLen * 8;
      if (neededBits <= cap * 8) {
        return { version: v, spec: table[v] };
      }
    }
    throw new Error("URL is too long for QR code");
  }

  function buildCodewords(bytes, version, spec) {
    var totalData = spec[0];
    var ecPerBlock = spec[1];
    var g1Blocks = spec[2];
    var g1Data = spec[3];
    var g2Blocks = spec[4];
    var g2Data = spec[5];

    var bits = [];
    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) {
        bits.push((val >> i) & 1);
      }
    }

    // Mode: Byte (0100)
    pushBits(4, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (var i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    var maxBits = totalData * 8;
    var term = Math.min(4, maxBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    var padBytes = [0xec, 0x11];
    var p = 0;
    while (bits.length < maxBits) {
      pushBits(padBytes[p % 2], 8);
      p++;
    }

    var dataBytes = [];
    for (var b = 0; b < bits.length; b += 8) {
      var val = 0;
      for (var k = 0; k < 8; k++) val = (val << 1) | bits[b + k];
      dataBytes.push(val);
    }

    var dataBlocks = [];
    var ecBlocks = [];
    var offset = 0;
    for (var b1 = 0; b1 < g1Blocks; b1++) {
      var blk1 = dataBytes.slice(offset, offset + g1Data);
      offset += g1Data;
      dataBlocks.push(blk1);
      ecBlocks.push(rsCompute(blk1, ecPerBlock));
    }
    for (var b2 = 0; b2 < g2Blocks; b2++) {
      var blk2 = dataBytes.slice(offset, offset + g2Data);
      offset += g2Data;
      dataBlocks.push(blk2);
      ecBlocks.push(rsCompute(blk2, ecPerBlock));
    }

    var result = [];
    var maxDataLen = Math.max(g1Data, g2Data);
    for (var c = 0; c < maxDataLen; c++) {
      for (var blkIdx = 0; blkIdx < dataBlocks.length; blkIdx++) {
        if (c < dataBlocks[blkIdx].length) result.push(dataBlocks[blkIdx][c]);
      }
    }
    for (var e = 0; e < ecPerBlock; e++) {
      for (var ecIdx = 0; ecIdx < ecBlocks.length; ecIdx++) {
        result.push(ecBlocks[ecIdx][e]);
      }
    }
    return result;
  }

  function createMatrix(version) {
    var size = version * 4 + 17;
    var modules = Array.from({ length: size }, function () {
      return new Int8Array(size).fill(-1);
    });
    var isFunc = Array.from({ length: size }, function () {
      return new Uint8Array(size);
    });

    function setFunc(r, c, val) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      modules[r][c] = val ? 1 : 0;
      isFunc[r][c] = 1;
    }

    function drawFinder(top, left) {
      for (var dr = -1; dr <= 7; dr++) {
        for (var dc = -1; dc <= 7; dc++) {
          var r = top + dr;
          var c = left + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          var on =
            (dr >= 0 && dr <= 6 && (dc === 0 || dc === 6)) ||
            (dc >= 0 && dc <= 6 && (dr === 0 || dr === 6)) ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4);
          setFunc(r, c, on);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (var i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    var pos = ALIGN_POS[version];
    for (var a = 0; a < pos.length; a++) {
      for (var b = 0; b < pos.length; b++) {
        var ar = pos[a];
        var ac = pos[b];
        if (
          (ar <= 8 && ac <= 8) ||
          (ar <= 8 && ac >= size - 8) ||
          (ar >= size - 8 && ac <= 8)
        ) {
          continue;
        }
        for (var dr = -2; dr <= 2; dr++) {
          for (var dc = -2; dc <= 2; dc++) {
            var on = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(ar + dr, ac + dc, on);
          }
        }
      }
    }

    // Reserve format info + dark module
    for (var k = 0; k <= 8; k++) {
      if (k !== 6) {
        isFunc[8][k] = 1;
        isFunc[k][8] = 1;
      }
      if (k < 8) {
        isFunc[8][size - 1 - k] = 1;
        isFunc[size - 1 - k][8] = 1;
      }
    }
    setFunc(size - 8, 8, 1);

    // Version info for >= 7
    if (version >= 7) {
      var rem = version;
      for (var vi = 0; vi < 12; vi++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
      var vBits = (version << 12) | rem;
      for (var p = 0; p < 18; p++) {
        var bit = (vBits >> p) & 1;
        var vr = Math.floor(p / 3);
        var vc = size - 11 + (p % 3);
        setFunc(vr, vc, bit);
        setFunc(vc, vr, bit);
      }
    }

    return { size: size, modules: modules, isFunc: isFunc };
  }

  function placeData(mat, codewords) {
    var size = mat.size;
    var bitIdx = 0;
    var totalBits = codewords.length * 8;
    var up = true;

    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var step = 0; step < size; step++) {
        var r = up ? size - 1 - step : step;
        for (var dx = 0; dx < 2; dx++) {
          var c = right - dx;
          if (mat.isFunc[r][c]) continue;
          var bit = 0;
          if (bitIdx < totalBits) {
            bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          mat.modules[r][c] = bit;
        }
      }
      up = !up;
    }
  }

  function maskFn(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
    return false;
  }

  function applyMaskAndFormat(mat, mask, ecLevel) {
    var size = mat.size;
    var grid = mat.modules.map(function (row) {
      return Int8Array.from(row);
    });

    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        if (!mat.isFunc[r][c] && maskFn(mask, r, c)) {
          grid[r][c] ^= 1;
        }
      }
    }

    // Format bits (bit 14 is MSB at (8,0)/(size-1,8), bit 0 is LSB at (0,8)/(8,size-1))
    var ecBits = ecLevel === "Q" ? 3 : 0;
    var data = (ecBits << 3) | mask;
    var rem = data;
    for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
    var fmt = ((data << 10) | rem) ^ 0x5412;

    for (var k = 0; k <= 5; k++) {
      var b = (fmt >> (14 - k)) & 1;
      grid[8][k] = b;
      grid[size - 1 - k][8] = b;
    }
    grid[8][7] = (fmt >> 8) & 1;
    grid[size - 7][8] = (fmt >> 8) & 1;
    grid[8][8] = (fmt >> 7) & 1;
    grid[8][size - 8] = (fmt >> 7) & 1;
    grid[7][8] = (fmt >> 6) & 1;
    grid[8][size - 7] = (fmt >> 6) & 1;
    for (var j = 0; j <= 5; j++) {
      var bit = (fmt >> (5 - j)) & 1;
      grid[5 - j][8] = bit;
      grid[8][size - 6 + j] = bit;
    }

    return grid;
  }

  function penaltyScore(grid) {
    var size = grid.length;
    var score = 0;

    // Rule 1: adjacent modules
    for (var r = 0; r < size; r++) {
      var runR = 1;
      var runC = 1;
      for (var c = 1; c < size; c++) {
        if (grid[r][c] === grid[r][c - 1]) runR++;
        else {
          if (runR >= 5) score += runR - 2;
          runR = 1;
        }
        if (grid[c][r] === grid[c - 1][r]) runC++;
        else {
          if (runC >= 5) score += runC - 2;
          runC = 1;
        }
      }
      if (runR >= 5) score += runR - 2;
      if (runC >= 5) score += runC - 2;
    }

    // Rule 2: 2x2 blocks
    for (var r2 = 0; r2 < size - 1; r2++) {
      for (var c2 = 0; c2 < size - 1; c2++) {
        var v = grid[r2][c2];
        if (v === grid[r2][c2 + 1] && v === grid[r2 + 1][c2] && v === grid[r2 + 1][c2 + 1]) {
          score += 3;
        }
      }
    }

    // Rule 3: 1:1:3:1:1 patterns
    function countFinderLike(line) {
      var hits = 0;
      for (var i = 0; i <= line.length - 11; i++) {
        var a =
          line[i] === 1 && line[i + 1] === 0 && line[i + 2] === 1 && line[i + 3] === 1 &&
          line[i + 4] === 1 && line[i + 5] === 0 && line[i + 6] === 1 &&
          line[i + 7] === 0 && line[i + 8] === 0 && line[i + 9] === 0 && line[i + 10] === 0;
        var b =
          line[i] === 0 && line[i + 1] === 0 && line[i + 2] === 0 && line[i + 3] === 0 &&
          line[i + 4] === 1 && line[i + 5] === 0 && line[i + 6] === 1 && line[i + 7] === 1 &&
          line[i + 8] === 1 && line[i + 9] === 0 && line[i + 10] === 1;
        if (a || b) hits++;
      }
      return hits * 40;
    }

    for (var rr = 0; rr < size; rr++) {
      score += countFinderLike(grid[rr]);
      var col = new Int8Array(size);
      for (var cc = 0; cc < size; cc++) col[cc] = grid[cc][rr];
      score += countFinderLike(col);
    }

    // Rule 4: dark ratio
    var dark = 0;
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) dark += grid[y][x];
    }
    var pct = (dark * 100) / (size * size);
    var prev5 = Math.floor(pct / 5) * 5;
    var next5 = prev5 + 5;
    score += Math.min(Math.abs(prev5 - 50) / 5, Math.abs(next5 - 50) / 5) * 10;

    return score;
  }

  function generate(text, ecLevel) {
    ecLevel = ecLevel || "M";
    var bytes = encodeUtf8(String(text));
    var picked = pickVersion(bytes.length, ecLevel);
    var codewords = buildCodewords(bytes, picked.version, picked.spec);
    var mat = createMatrix(picked.version);
    placeData(mat, codewords);

    var bestGrid = null;
    var bestScore = Infinity;
    for (var mask = 0; mask < 8; mask++) {
      var candidate = applyMaskAndFormat(mat, mask, ecLevel);
      var s = penaltyScore(candidate);
      if (s < bestScore) {
        bestScore = s;
        bestGrid = candidate;
      }
    }
    return {
      version: picked.version,
      size: mat.size,
      modules: bestGrid
    };
  }

  function toSVG(text, opts) {
    opts = opts || {};
    var qr = generate(text, opts.ecLevel || "M");
    var margin = opts.margin != null ? opts.margin : 4;
    var dark = opts.darkColor || "#1D0B16";
    var light = opts.lightColor || "#FFFFFF";
    var total = qr.size + margin * 2;
    var paths = [];
    for (var r = 0; r < qr.size; r++) {
      for (var c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          paths.push("M" + (c + margin) + "," + (r + margin) + "h1v1h-1z");
        }
      }
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      total + " " + total +
      '" shape-rendering="crispEdges">' +
      '<rect width="100%" height="100%" fill="' + light + '"/>' +
      '<path d="' + paths.join("") + '" fill="' + dark + '"/>' +
      "</svg>"
    );
  }

  function drawToCanvas(canvas, text, opts) {
    opts = opts || {};
    var qr = generate(text, opts.ecLevel || "M");
    var sizePx = opts.size || 512;
    var margin = opts.margin != null ? opts.margin : 4;
    var dark = opts.darkColor || "#1D0B16";
    var light = opts.lightColor || "#FFFFFF";
    var total = qr.size + margin * 2;
    var cell = Math.floor(sizePx / total);
    var actualSize = cell * total;

    canvas.width = actualSize;
    canvas.height = actualSize;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, actualSize, actualSize);
    ctx.fillStyle = dark;
    for (var r = 0; r < qr.size; r++) {
      for (var c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          ctx.fillRect((c + margin) * cell, (r + margin) * cell, cell, cell);
        }
      }
    }
    return qr;
  }

  root.SimpleQR = {
    generate: generate,
    toSVG: toSVG,
    drawToCanvas: drawToCanvas
  };
})(typeof window !== "undefined" ? window : globalThis);
