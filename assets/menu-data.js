window.ITALIAN_BOX_CONFIG = {
  restaurantName: "The Italian Box",
  tagline: "Feel The Italian Magic!",
  whatsappNumber: "919011965001", // +91 9011965001
  displayPhone: "9011965001",
  currency: "₹",
  partyNote: "We Accept All Types of Party & Event Orders!"
};

window.ITALIAN_BOX_MENU = [
  {
    id: "combos",
    title: "Super Saver Combos",
    subtitle: "Curated meal boxes packed with pizza, pasta & refreshing mojitos",
    badge: "Best Value",
    items: [
      {
        id: "combo-jingle-veg",
        name: "Jingle Bell Combo Box (Veg)",
        description: "Paneer tikka pizza, Alfredo pasta & Mojito.",
        image: "assets/dishes/combo-jingle-veg.jpg",
        veg: true,
        tag: "Combo",
        variants: [
          { label: "Small", price: 529 },
          { label: "Large", price: 629 }
        ]
      },
      {
        id: "combo-jingle-nonveg",
        name: "Jingle Bell Combo Box (Non-Veg)",
        description: "Pepperoni pizza, Cheesy chicken pasta & Mojito.",
        image: "assets/dishes/combo-jingle-nonveg.jpg",
        veg: false,
        tag: "Combo",
        variants: [
          { label: "Small", price: 529 },
          { label: "Large", price: 629 }
        ]
      },
      {
        id: "combo-santa-veg",
        name: "Santa Special Combo Box (Veg)",
        description: "Three cheese pizza & Mojito.",
        image: "assets/dishes/combo-santa-veg.jpg",
        veg: true,
        tag: "Combo",
        variants: [
          { label: "Small", price: 389 },
          { label: "Large", price: 489 }
        ]
      },
      {
        id: "combo-santa-nonveg",
        name: "Santa Special Combo Box (Non-Veg)",
        description: "Butter chicken tikka pizza & Mojito.",
        image: "assets/dishes/combo-santa-nonveg.jpg",
        veg: false,
        tag: "Combo",
        variants: [
          { label: "Small", price: 389 },
          { label: "Large", price: 489 }
        ]
      },
      {
        id: "combo-northpole-veg",
        name: "The North Pole Mega Combo Box (Veg)",
        description: "Crispy veg pizza, Aglio-e-olio, Cheese garlic bread & Mojitos x 2.",
        image: "assets/dishes/combo-northpole-veg.jpg",
        veg: true,
        tag: "Mega Box",
        variants: [
          { label: "Small", price: 889 },
          { label: "Large", price: 989 }
        ]
      },
      {
        id: "combo-northpole-nonveg",
        name: "The North Pole Mega Combo Box (Non-Veg)",
        description: "Butter chicken tikka pizza, Cheesy chicken pasta, Cheese garlic bread & Mojitos x 2.",
        image: "assets/dishes/combo-northpole-nonveg.jpg",
        veg: false,
        tag: "Mega Box",
        variants: [
          { label: "Small", price: 889 },
          { label: "Large", price: 989 }
        ]
      }
    ]
  },
  {
    id: "pizza",
    title: "Pizza",
    subtitle: "Hand-stretched crust, rich sauces & bubbling mozzarella",
    items: [
      {
        id: "pizza-paneer-tikka",
        name: "Paneer Tikka Pizza",
        description: "Smoky spiced paneer tikka chunks with onions, capsicum & mozzarella.",
        image: "assets/dishes/pizza-paneer-tikka.jpg",
        veg: true,
        tag: "Bestseller",
        variants: [
          { label: "Small", price: 249 },
          { label: "Large", price: 349 }
        ]
      },
      {
        id: "pizza-crispy-veggie",
        name: "Crispy Veggie Pizza",
        description: "Loaded with crunchy garden vegetables, olives, corn & signature pizza sauce.",
        image: "assets/dishes/pizza-crispy-veggie.jpg",
        veg: true,
        variants: [
          { label: "Small", price: 249 },
          { label: "Large", price: 349 }
        ]
      },
      {
        id: "pizza-three-cheese",
        name: "Three Cheese Pizza",
        description: "Indulgent triple-cheese blend baked to golden perfection with fresh basil.",
        image: "assets/dishes/pizza-three-cheese.jpg",
        veg: true,
        tag: "Chef's Pick",
        variants: [
          { label: "Small", price: 299 },
          { label: "Large", price: 399 }
        ]
      },
      {
        id: "pizza-butter-chicken",
        name: "Butter Chicken Pizza",
        description: "Rich creamy makhani gravy topped with tender butter chicken & cheese.",
        image: "assets/dishes/pizza-butter-chicken.jpg",
        veg: false,
        tag: "Bestseller",
        variants: [
          { label: "Small", price: 299 },
          { label: "Large", price: 399 }
        ]
      },
      {
        id: "pizza-pepperoni",
        name: "Pepperoni Pizza",
        description: "Classic Italian pepperoni slices over tomato sauce & mozzarella.",
        image: "assets/dishes/pizza-pepperoni.jpg",
        veg: false,
        variants: [
          { label: "Small", price: 299 },
          { label: "Large", price: 399 }
        ]
      }
    ]
  },
  {
    id: "pasta",
    title: "Pasta",
    subtitle: "Choose Penne or Spaghetti tossed fresh to order",
    items: [
      {
        id: "pasta-alfredo",
        name: "Alfredo Pasta",
        description: "Velvety creamy white sauce with garlic, herbs & parmesan.",
        image: "assets/dishes/pasta-alfredo.jpg",
        veg: true,
        tag: "Creamy",
        variants: [
          { label: "Penne", price: 199 },
          { label: "Spaghetti", price: 199 }
        ]
      },
      {
        id: "pasta-arabiata",
        name: "Arabiata Pasta",
        description: "Tangy spiced Italian red sauce infused with garlic & chilli flakes.",
        image: "assets/dishes/pasta-arabiata.jpg",
        veg: true,
        variants: [
          { label: "Penne", price: 199 },
          { label: "Spaghetti", price: 199 }
        ]
      },
      {
        id: "pasta-aglio-olio",
        name: "Aglio-e-Olio",
        description: "Classic spaghetti sautéed in extra-virgin olive oil, toasted garlic & herbs.",
        image: "assets/dishes/pasta-aglio-olio.jpg",
        veg: true,
        variants: [
          { label: "Spaghetti", price: 299 }
        ]
      },
      {
        id: "pasta-cheesy-chicken",
        name: "Cheesy Chicken Pasta",
        description: "Juicy seasoned chicken tossed in rich, molten cheese sauce.",
        image: "assets/dishes/pasta-cheesy-chicken.jpg",
        veg: false,
        tag: "Bestseller",
        variants: [
          { label: "Penne", price: 249 },
          { label: "Spaghetti", price: 249 }
        ]
      }
    ]
  },
  {
    id: "breads",
    title: "Breads",
    subtitle: "Warm, garlicky oven-baked sides",
    items: [
      {
        id: "bread-garlic",
        name: "Garlic Bread",
        description: "Crisp toasted baguette brushed with aromatic garlic herb butter.",
        image: "assets/dishes/bread-garlic.jpg",
        veg: true,
        variants: [
          { label: "Regular", price: 109 }
        ]
      },
      {
        id: "bread-cheese-garlic",
        name: "Cheese Garlic Bread",
        description: "Golden garlic bread blanketed in bubbling mozzarella cheese.",
        image: "assets/dishes/bread-cheese-garlic.jpg",
        veg: true,
        tag: "Popular",
        variants: [
          { label: "Regular", price: 149 }
        ]
      },
      {
        id: "bread-exotic-cheese-garlic",
        name: "Exotic Cheese Garlic Bread",
        description: "Loaded garlic bread with exotic toppings & extra melted cheese.",
        image: "assets/dishes/bread-exotic-cheese-garlic.jpg",
        veg: true,
        variants: [
          { label: "Regular", price: 199 }
        ]
      }
    ]
  },
  {
    id: "beverages",
    title: "Beverages",
    subtitle: "Refreshing mojitos & warm hot chocolate",
    items: [
      {
        id: "bev-virgin-mojito",
        name: "Virgin Mojito",
        description: "Cool mint leaves, zesty lime & sparkling fizz.",
        image: "assets/dishes/bev-virgin-mojito.jpg",
        veg: true,
        variants: [
          { label: "Regular", price: 99 }
        ]
      },
      {
        id: "bev-blue-ocean-mojito",
        name: "Blue Ocean Mojito",
        description: "Refreshing blue curacao citrus cooler with mint & crushed ice.",
        image: "assets/dishes/bev-blue-ocean-mojito.jpg",
        veg: true,
        variants: [
          { label: "Regular", price: 109 }
        ]
      },
      {
        id: "bev-spicy-guava-mojito",
        name: "Spicy Guava Mojito",
        description: "Sweet pink guava with a tangy chilli-lime twist.",
        image: "assets/dishes/bev-spicy-guava-mojito.jpg",
        veg: true,
        tag: "Special",
        variants: [
          { label: "Regular", price: 129 }
        ]
      },
      {
        id: "bev-hot-chocolate",
        name: "Hot Chocolate",
        description: "Rich, velvety hot cocoa crafted for chocolate lovers.",
        image: "assets/dishes/bev-hot-chocolate.jpg",
        veg: true,
        variants: [
          { label: "Regular", price: 99 }
        ]
      }
    ]
  }
];
