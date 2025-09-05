export interface MenuItem {
  id: number
  name: string
  description: string
  price: string
  image: string
  category: string
}

export const menuItems: MenuItem[] = [
  // Starters
  {
    id: 1,
    name: "Bruschetta Classica",
    description: "Grilled bread with fresh tomatoes, basil, and garlic",
    price: "$12",
    image: "https://images.unsplash.com/photo-1506280754576-f6fa8a873550?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=800&h=600&fit=crop&crop=center",
    category: "Starters"
  },
  {
    id: 2,
    name: "Antipasto Platter",
    description: "Selection of cured meats, cheeses, olives, and vegetables",
    price: "$18",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
    category: "Starters"
  },
  {
    id: 3,
    name: "Calamari Fritti",
    description: "Crispy fried squid rings with marinara sauce",
    price: "$16",
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    category: "Starters"
  },

  // Main Course
  {
    id: 4,
    name: "Spaghetti Carbonara",
    description: "Classic Roman pasta with eggs, pancetta, and pecorino cheese",
    price: "$24",
    image: "https://images.unsplash.com/photo-1633337474564-1d9478ca4e2e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U3BhZ2hldHRpJTIwQ2FyYm9uYXJhfGVufDB8fDB8fHwy?w=800&h=600&fit=crop&crop=center",
    category: "Main Course"
  },
  {
    id: 5,
    name: "Margherita Pizza",
    description: "Wood-fired pizza with San Marzano tomatoes, fresh mozzarella, and basil",
    price: "$22",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    category: "Main Course"
  },
  {
    id: 6,
    name: "Osso Buco",
    description: "Braised veal shanks with saffron risotto and gremolata",
    price: "$42",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    category: "Main Course"
  },
  {
    id: 7,
    name: "Chicken Parmigiana",
    description: "Breaded chicken breast with marinara sauce and melted mozzarella",
    price: "$28",
    image: "https://images.unsplash.com/photo-1660297730980-fc6d2fd81ef7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UGFybWlnaWFuYXxlbnwwfHwwfHx8Mg%3D%3D?w=800&h=600&fit=crop&crop=center",
    category: "Main Course"
  },

  // Desserts
  {
    id: 8,
    name: "Tiramisu",
    description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone",
    price: "$12",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    category: "Desserts"
  },
  {
    id: 9,
    name: "Cannoli",
    description: "Crispy pastry shells filled with sweet ricotta cheese and chocolate chips",
    price: "$10",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    category: "Desserts"
  },
  {
    id: 10,
    name: "Gelato",
    description: "Artisanal Italian ice cream in various flavors",
    price: "$8",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2127&q=80",
    category: "Desserts"
  },

  // Drinks
  {
    id: 11,
    name: "Italian Wine Selection",
    description: "Curated selection of premium Italian wines",
    price: "$15-45",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    category: "Drinks"
  },
  {
    id: 12,
    name: "Espresso",
    description: "Authentic Italian espresso made with premium beans",
    price: "$4",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    category: "Drinks"
  },
  {
    id: 13,
    name: "Limoncello",
    description: "Traditional Italian lemon liqueur served chilled",
    price: "$8",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    category: "Drinks"
  }
]

export const categories = ["All", "Starters", "Main Course", "Desserts", "Drinks"]
