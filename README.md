# The Italian Box – Digital Menu & WhatsApp Ordering

A responsive digital menu and ordering website for **The Italian Box**. Customers can explore the restaurant's menu, choose food items, and send their order directly to the restaurant through WhatsApp.

The project also includes a QR Code and Table Standee Generator, making it easy to create table-specific QR codes and printable branded materials for in-store use.

## Live Demo

- **Website:** https://as-italian-box-website.vercel.app
- **GitHub Repository:** https://github.com/Atharva0421/as-italian-box-website

## Project Overview

The Italian Box provides a simple digital ordering experience without requiring customers to install an application or create an account.

Customers can open the menu using the website or by scanning a QR code placed on a restaurant table. They can browse available food items, prepare an order, and continue the ordering process through WhatsApp.

The project contains two main parts:

1. **Customer Digital Menu** – The restaurant's online menu and WhatsApp ordering experience.
2. **QR Code & Table Standee Generator** – A utility for generating QR codes and printable table displays linked to the live menu.

## Features

### Customer Digital Menu

- Responsive menu interface for mobile and desktop screens.
- Digital food menu for browsing restaurant offerings.
- Menu categories including pizza, pasta, garlic bread, mojitos, and combo offers.
- Food item selection and WhatsApp-based order flow.
- Direct connection to the restaurant's WhatsApp ordering number.
- Restaurant branding and customer-friendly interface.

### QR Code & Table Standee Generator

- Generate a QR code linked to the live digital menu.
- Optionally assign a table number or label to a QR code.
- Include the table reference in the WhatsApp order link.
- Download the QR code as a PNG image.
- Download the QR code as an SVG file.
- Generate a branded, printable QR poster in PNG format.
- Print a table standee directly from the browser.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and content |
| CSS3 | Styling, layout, and responsive design |
| JavaScript | Menu interactions and QR generation functionality |
| Google Fonts | Typography |
| Vercel | Website hosting and deployment |

This repository is implemented as a lightweight front-end website using HTML, CSS, and JavaScript.

## Project Structure

```text
as-italian-box-website/
│
├── assets/
│   └── logo.png
│
├── index.html
├── qr-generator.html
└── README.md
```

- `index.html` – Main customer-facing digital menu and WhatsApp ordering page.
- `qr-generator.html` – QR code and printable table standee generator.
- `assets/` – Website assets, including the restaurant logo.
- `README.md` – Project documentation.

## Getting Started

### Prerequisites

- A modern web browser.
- Git (optional, for cloning the repository).
- A code editor such as Visual Studio Code.

### Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Atharva0421/as-italian-box-website.git
   ```

2. Open the project folder:

   ```bash
   cd as-italian-box-website
   ```

3. Open `index.html` in your browser, or use the VS Code Live Server extension.

4. To use the QR generator, open `qr-generator.html`.

## Generating Restaurant QR Codes

1. Deploy the website so it has a publicly accessible HTTPS URL.
2. Open `qr-generator.html`.
3. Enter the live menu website URL.
4. Optionally enter a table number or label.
5. Generate and download the QR code or branded poster.
6. Print and place the QR code on the relevant restaurant table.

**Important:** Use the deployed website URL when generating customer-facing QR codes. A QR code containing a local development URL will not work for customers scanning it on their phones.

## WhatsApp Ordering

The website uses WhatsApp to pass the customer's order to the restaurant. This provides a straightforward ordering workflow without requiring a separate ordering application or backend service.

Restaurant WhatsApp: **+91 9011965001**

## Deployment

The website is deployed using Vercel.

To deploy your own copy:

1. Import the GitHub repository into Vercel.
2. Configure the project as a static website.
3. Deploy the project.
4. Use the generated live URL in the QR Code Generator.

## Future Improvements

- Online payment integration.
- Order management dashboard for restaurant staff.
- Menu and pricing management.
- Order status and confirmation tracking.
- Analytics for customer orders and popular menu items.

## Author

**Atharva Dhawale**

GitHub: https://github.com/Atharva0421

---

*Built to make restaurant menu browsing and WhatsApp ordering simple and accessible.*
