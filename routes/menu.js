const express = require('express');
const router = express.Router();

// Sample menu items for different categories
const lunchItems = [
  { 
    name: 'Grilled Chicken Sandwich', 
    description: 'Juicy grilled chicken with fresh veggies.', 
    price: 6.99,
    image: '/images/lunch/grilled-chicken-sandwich.jpg', // Path to image
    icon: 'fas fa-utensils' // Font Awesome icon class
  },
  { 
    name: 'Veggie Wrap', 
    description: 'A healthy wrap filled with mixed veggies and hummus.', 
    price: 5.49,
    image: '/images/lunch/veggie-wrap.jpg',
    icon: 'fas fa-carrot'
  },
  { 
    name: 'Caesar Salad', 
    description: 'Crisp romaine lettuce, croutons, and Caesar dressing.', 
    price: 4.99,
    image: '/images/lunch/caesar-salad.jpg',
    icon: 'fas fa-leaf'
  },
];

const dinnerItems = [
  { 
    name: 'Pasta Primavera', 
    description: 'Pasta tossed with fresh vegetables and herbs.', 
    price: 8.99,
    image: '/images/dinner/pasta-primavera.jpg',
    icon: 'fas fa-pasta'
  },
  { 
    name: 'Paneer Butter Masala', 
    description: 'Cubes of paneer in rich butter sauce.', 
    price: 9.49,
    image: '/images/dinner/paneer-butter-masala.jpg',
    icon: 'fas fa-pepper-hot'
  },
  { 
    name: 'Grilled Salmon', 
    description: 'Fresh salmon fillet grilled to perfection.', 
    price: 12.99,
    image: '/images/dinner/grilled-salmon.jpg',
    icon: 'fas fa-fish'
  },
];

const tiffinItems = [
  { 
    name: 'Mixed Vegetable Curry', 
    description: 'A delightful mix of seasonal vegetables in curry.', 
    price: 5.99,
    image: '/images/tiffin/mixed-vegetable-curry.jpg',
    icon: 'fas fa-carrot'
  },
  { 
    name: 'Lentil Dal', 
    description: 'Protein-rich lentil dish served with rice or bread.', 
    price: 4.99,
    image: '/images/tiffin/lentil-dal.jpg',
    icon: 'fas fa-bowl-rice'
  },
  { 
    name: 'Chappati & Sabzi', 
    description: 'Whole wheat flatbread served with seasonal sabzi.', 
    price: 3.99,
    image: '/images/tiffin/chappati-sabzi.jpg',
    icon: 'fas fa-bread-slice'
  },
];

// Route to display the menu
router.get('/', (req, res) => {
  res.render('menu', {
    title: "Canteen's Menu",
    lunchItems,
    dinnerItems,
    tiffinItems
  });
});

module.exports = router;
