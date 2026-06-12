// Define what a single Dish object MUST look like
export type Dish = {
  id: string;
  name: string;
  price: number;
  availableItems: number;
  image: string;
  category: "hot-dishes" | "cold-dishes" | "soup" | "grill" | "appetizer" | "dessert";
};

export const SAMPLE_DISHES: Dish[] = [
  // === HOT DISHES ===
  {
    id: "1",
    name: "Spicy seasoned seafood noodles",
    price: 2.29,
    availableItems: 20,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80",
    category: "hot-dishes"
  },
  {
    id: "2",
    name: "Salted Pasta with mushroom sauce",
    price: 2.69,
    availableItems: 11,
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&q=80",
    category: "hot-dishes"
  },
  {
    id: "4",
    name: "Healthy noodle with spinach leaf",
    price: 3.29,
    availableItems: 22,
    image: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=500&q=80",
    category: "hot-dishes"
  },
  {
    id: "5",
    name: "Hot spicy fried rice with omelet",
    price: 3.49,
    availableItems: 13,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80",
    category: "hot-dishes"
  },
  {
    id: "6",
    name: "Spicy instant noodle with special omelette",
    price: 3.59,
    availableItems: 17,
    category: "hot-dishes",
    image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=400"
  },
  {
    id: "nig-hot-1",
    name: "Smoky Nigerian Jollof Rice with Grilled Chicken",
    price: 5.50,
    availableItems: 25,
    category: "hot-dishes",
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=500&q=80"
  },

  // === COLD DISHES ===
  {
    id: "cold-1",
    name: "Premium salmon fresh sashimi platter",
    price: 8.50,
    availableItems: 8,
    image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=500&q=80",
    category: "cold-dishes"
  },
  {
    id: "cold-2",
    name: "Tuna avocado tartar with sesame crisp",
    price: 6.25,
    availableItems: 12,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80",
    category: "cold-dishes"
  },
  {
    id: "cold-3",
    name: "Chilled soba noodles with dipping sauce",
    price: 4.75,
    availableItems: 14,
    image: "https://images.unsplash.com/photo-1516685018646-549198525c1b?w=500&q=80",
    category: "cold-dishes"
  },

  // === SOUP ===
  {
    id: "3",
    name: "Beef dumpling in hot and sour soup",
    price: 2.99,
    availableItems: 16,
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=500&q=80",
    category: "soup"
  },
  {
    id: "nig-soup-1",
    name: "Rich Efo Riro (Sprawling Spinach Stew)",
    price: 4.50,
    availableItems: 15,
    category: "soup",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80", 
  },

  // === GRILL ===
  {
    id: "nig-grill-1",
    name: "Spicy Beef Suya with Onions & Tomato",
    price: 6.00,
    availableItems: 30,
    category: "grill",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
  },

  // === APPETIZER ===
  {
    id: "7",
    name: "Crispy golden vegetable spring rolls",
    price: 3.50,
    availableItems: 30,
    category: "appetizer",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400"
  },
  {
    id: "8",
    name: "Crunchy tempura prawns with sweet chili",
    price: 5.99,
    availableItems: 18,
    category: "appetizer",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400"
  },
  {
    id: "nig-app-1",
    name: "Golden Sweet Puff Puff Basket",
    price: 2.00,
    availableItems: 40,
    category: "appetizer",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80"
  },

  // === DESSERT ===
  {
    id: "9",
    name: "Matcha green tea lava cake",
    price: 4.50,
    availableItems: 9,
    category: "dessert",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400"
  },
  {
    id: "10",
    name: "Classic New York strawberry cheesecake",
    price: 4.99,
    availableItems: 12,
    category: "dessert",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400"
  }
];