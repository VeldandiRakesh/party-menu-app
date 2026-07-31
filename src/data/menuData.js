const menuData = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "starter",
    isVeg: true,
    price: 299,
    image:
      "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg",
    description: "Classic cheese pizza with fresh basil."
  },
  {
    id: 2,
    name: "Veg Burger",
    category: "main",
    isVeg: true,
    price: 199,
    image:
      "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg",
    description: "Loaded vegetable burger with cheese."
  },
  {
    id: 3,
    name: "White Sauce Pasta",
    category: "main",
    isVeg: true,
    price: 249,
    image:
      "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
    description: "Creamy white sauce pasta."
  },
  {
    id: 4,
    name: "Chocolate Cake",
    category: "dessert",
    isVeg: true,
    price: 180,
    image:
      "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
    description: "Rich chocolate truffle cake."
  },

  // Veg Starters
  {
    id: 5,
    name: "Paneer Tikka",
    category: "starter",
    isVeg: true,
    price: 249,
    image:
      "https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg",
    description: "Grilled paneer cubes with spices."
  },
  {
  id: 6,
  name: "Veg Spring Rolls",
  category: "starter",
  isVeg: true,
  price: 179,
  image: "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg",
  description: "Crispy vegetable spring rolls."
},

  // Non-Veg Starters
  {
    id: 7,
    name: "Chicken Wings",
    category: "starter",
    isVeg: false,
    price: 299,
    image:
      "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
    description: "Spicy grilled chicken wings."
  },
  {
    id: 8,
    name: "Chicken Tikka",
    category: "starter",
    isVeg: false,
    price: 349,
    image:
      "https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg",
    description: "Tender grilled chicken tikka."
  },

  // Main Course
  {
    id: 9,
    name: "Chicken Biryani",
    category: "main",
    isVeg: false,
    price: 349,
    image:
      "https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg",
    description: "Hyderabadi dum chicken biryani."
  },
  {
    id: 10,
    name: "Butter Chicken",
    category: "main",
    isVeg: false,
    price: 399,
    image:
      "https://images.pexels.com/photos/7625058/pexels-photo-7625058.jpeg",
    description: "Creamy butter chicken curry."
  },
  {
    id: 11,
    name: "Veg Fried Rice",
    category: "main",
    isVeg: true,
    price: 199,
    image:
      "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg",
    description: "Vegetable fried rice."
  },

  // Sides
  {
    id: 12,
    name: "French Fries",
    category: "sides",
    isVeg: true,
    price: 129,
    image:
      "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg",
    description: "Crispy golden fries."
  },
  {
    id: 13,
    name: "Garlic Bread",
    category: "sides",
    isVeg: true,
    price: 149,
    image:
      "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
    description: "Fresh garlic bread with herbs."
  },

  // Desserts
  {
    id: 14,
    name: "Ice Cream Sundae",
    category: "dessert",
    isVeg: true,
    price: 160,
    image:
      "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg",
    description: "Vanilla sundae with chocolate syrup."
  },
  {
    id: 15,
    name: "Brownie",
    category: "dessert",
    isVeg: true,
    price: 170,
    image:
      "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
    description: "Warm chocolate brownie with nuts."
  },
    {
    id: 16,
    name: "Tom Yum Soup",
    category: "starter",
    isVeg: false,
    price: 220,
    image: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg",
    description: "Spicy Thai soup with mushrooms and herbs."
  },
  {
    id: 17,
    name: "Bruschetta",
    category: "starter",
    isVeg: true,
    price: 180,
    image: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
    description: "Toasted bread topped with tomatoes and basil."
  },
  {
    id: 18,
    name: "Spring Rolls",
    category: "starter",
    isVeg: true,
    price: 170,
    image: "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg",
    description: "Crispy vegetable spring rolls."
  },
  {
    id: 19,
    name: "Buffalo Wings",
    category: "starter",
    isVeg: false,
    price: 320,
    image: "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
    description: "Hot and spicy buffalo chicken wings."
  },
  {
    id: 20,
    name: "Caesar Salad",
    category: "sides",
    isVeg: true,
    price: 190,
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
    description: "Fresh lettuce with creamy Caesar dressing."
  },
  {
    id: 21,
    name: "Mashed Potato",
    category: "sides",
    isVeg: true,
    price: 150,
    image: "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg",
    description: "Creamy mashed potatoes with butter."
  },
  {
    id: 22,
    name: "Chicken Alfredo",
    category: "main",
    isVeg: false,
    price: 360,
    image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
    description: "Creamy Alfredo pasta with grilled chicken."
  },
  {
    id: 23,
    name: "Palak Paneer",
    category: "main",
    isVeg: true,
    price: 260,
    image: "https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg",
    description: "Paneer cooked in spinach gravy."
  },
  {
    id: 24,
    name: "Hyderabadi Biryani",
    category: "main",
    isVeg: false,
    price: 399,
    image: "https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg",
    description: "Authentic Hyderabadi dum biryani."
  },
  {
    id: 25,
    name: "Veg Noodles",
    category: "main",
    isVeg: true,
    price: 210,
    image: "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg",
    description: "Stir-fried noodles with vegetables."
  },
  {
    id: 26,
    name: "Paneer Butter Masala",
    category: "main",
    isVeg: true,
    price: 290,
    image: "https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg",
    description: "Paneer cubes in rich butter gravy."
  },
  {
    id: 27,
    name: "Grilled Fish",
    category: "main",
    isVeg: false,
    price: 450,
    image: "https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg",
    description: "Fresh grilled fish with lemon butter."
  },
  {
    id: 28,
    name: "Mojito",
    category: "dessert",
    isVeg: true,
    price: 120,
    image: "https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg",
    description: "Refreshing mint and lime cooler."
  },
  {
    id: 29,
    name: "Cheese Cake",
    category: "dessert",
    isVeg: true,
    price: 220,
    image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
    description: "Creamy New York style cheesecake."
  },
  {
    id: 30,
    name: "Tiramisu",
    category: "dessert",
    isVeg: true,
    price: 240,
    image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
    description: "Classic Italian coffee-flavored dessert."
  },
  {
    id: 31,
    name: "Fruit Salad",
    category: "dessert",
    isVeg: true,
    price: 160,
    image: "https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg",
    description: "Fresh seasonal fruit bowl."
  },
  {
    id: 32,
    name: "Chocolate Shake",
    category: "dessert",
    isVeg: true,
    price: 180,
    image: "https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg",
    description: "Rich chocolate milkshake."
  },
  {
    id: 33,
    name: "Cold Coffee",
    category: "dessert",
    isVeg: true,
    price: 150,
    image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
    description: "Chilled coffee with ice cream."
  },
    {
    id: 34,
    name: "Grilled Corn",
    category: "sides",
    isVeg: true,
    price: 110,
    image: "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg",
    description: "Charcoal grilled sweet corn with butter."
  },
  {
    id: 35,
    name: "Mushroom Risotto",
    category: "main",
    isVeg: true,
    price: 320,
    image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
    description: "Creamy Italian rice with mushrooms."
  },
  {
    id: 36,
    name: "Lamb Tagine",
    category: "main",
    isVeg: false,
    price: 520,
    image: "https://images.pexels.com/photos/7625058/pexels-photo-7625058.jpeg",
    description: "Moroccan lamb curry with herbs."
  },
  {
    id: 37,
    name: "Kebab Platter",
    category: "starter",
    isVeg: false,
    price: 430,
    image: "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
    description: "Mixed grilled kebabs."
  },
  {
    id: 38,
    name: "Rasam Rice",
    category: "main",
    isVeg: true,
    price: 190,
    image: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg",
    description: "South Indian comfort meal."
  },
  {
    id: 39,
    name: "Chocolate Lava Cake",
    category: "dessert",
    isVeg: true,
    price: 230,
    image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
    description: "Warm cake with molten chocolate."
  },
  {
    id: 40,
    name: "Prawn Curry",
    category: "main",
    isVeg: false,
    price: 470,
    image: "https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg",
    description: "Spicy coastal prawn curry."
  },
  {
    id: 41,
    name: "Mango Kulfi",
    category: "dessert",
    isVeg: true,
    price: 150,
    image: "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg",
    description: "Traditional Indian frozen dessert."
  },
  {
    id: 42,
    name: "Greek Salad",
    category: "sides",
    isVeg: true,
    price: 210,
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
    description: "Fresh vegetables with feta cheese."
  },
  {
    id: 43,
    name: "Fish Fingers",
    category: "starter",
    isVeg: false,
    price: 310,
    image: "https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg",
    description: "Crispy fish fingers with tartar sauce."
  },
  {
    id: 44,
    name: "Pav Bhaji",
    category: "main",
    isVeg: true,
    price: 220,
    image: "https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg",
    description: "Mumbai style pav bhaji."
  },
  {
    id: 45,
    name: "Chicken Curry",
    category: "main",
    isVeg: false,
    price: 340,
    image: "https://images.pexels.com/photos/7625058/pexels-photo-7625058.jpeg",
    description: "Traditional Indian chicken curry."
  },
  {
    id: 46,
    name: "Chole Bhature",
    category: "main",
    isVeg: true,
    price: 240,
    image: "https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg",
    description: "Punjabi chole with fluffy bhature."
  },
  {
    id: 47,
    name: "Milk Shake",
    category: "dessert",
    isVeg: true,
    price: 140,
    image: "https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg",
    description: "Classic vanilla milkshake."
  },
  {
    id: 48,
    name: "Chicken Momos",
    category: "starter",
    isVeg: false,
    price: 220,
    image: "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg",
    description: "Steamed chicken dumplings."
  },
  {
    id: 49,
    name: "Veg Momos",
    category: "starter",
    isVeg: true,
    price: 180,
    image: "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg",
    description: "Steamed vegetable dumplings."
  },
  {
    id: 50,
    name: "Falooda",
    category: "dessert",
    isVeg: true,
    price: 190,
    image: "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg",
    description: "Rose-flavoured Indian dessert drink."
  }
];

export default menuData;