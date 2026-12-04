const mongoose = require('mongoose');
require('dotenv').config({ path: __dirname + '/../.env' });

const Admin = require('../models/Admin');
const MenuItem = require('../models/MenuItem');
const MenuCategory = require('../models/MenuCategory');
const Service = require('../models/Service');
const Gallery = require('../models/Gallery');
const Testimonial = require('../models/Testimonial');
const Offer = require('../models/Offer');
const About = require('../models/About');
const Reservation = require('../models/Reservation');

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ginger_cafe';
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to MongoDB for seeding...');

    // Clear existing collections
    await Promise.all([
      Admin.deleteMany(),
      MenuItem.deleteMany(),
      MenuCategory.deleteMany(),
      Service.deleteMany(),
      Gallery.deleteMany(),
      Testimonial.deleteMany(),
      Offer.deleteMany(),
      About.deleteMany(),
      Reservation.deleteMany()
    ]);

    console.log('[Seed] Cleared old data.');

    // 1. Create Default Admin
    const admin = await Admin.create({
      name: 'Ginger Executive Admin',
      email: process.env.ADMIN_DEFAULT_EMAIL || 'admin@gingercafe.com',
      password: process.env.ADMIN_DEFAULT_PASSWORD || 'admin123',
      role: 'superadmin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
    });
    console.log(`[Seed] Admin created: ${admin.email}`);

    // 2. Create 10 Categories
    const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const rawCategories = [
      { name: 'Starters', description: 'Crispy appetizers and sizzling tandoori delights', order: 1 },
      { name: 'Main Course', description: 'Hearty curries, rich gravies and wholesome platters', order: 2 },
      { name: 'Indian', description: 'Authentic regional recipes from royal Indian kitchens', order: 3 },
      { name: 'Chinese', description: 'Wok-tossed noodles, fried rice, and savory Asian sauces', order: 4 },
      { name: 'Italian', description: 'Classic Tuscan-inspired creations crafted with fresh herbs', order: 5 },
      { name: 'Pizza', description: 'Hand-stretched sourdough pizzas baked in wood-fire ovens', order: 6 },
      { name: 'Pasta', description: 'Artisanal pasta tossed in velvety garlic and parmesan sauces', order: 7 },
      { name: 'Desserts', description: 'Decadent sweet endings crafted to royal perfection', order: 8 },
      { name: 'Beverages', description: 'Artisanal coffees, fresh mocktails, and refreshing coolers', order: 9 },
      { name: 'Breads & Rice', description: 'Clay-oven baked naans, rotis, and aromatic basmati rice', order: 10 }
    ];
    const categoriesData = rawCategories.map(c => ({ ...c, slug: slugify(c.name) }));
    await MenuCategory.insertMany(categoriesData);
    console.log('[Seed] 10 Menu Categories seeded.');

    // 3. Create 24 Realistic Menu Items
    const rawMenuItemsData = [
      {
        name: 'Royal Paneer Tikka',
        description: 'Tender cottage cheese cubes marinated in Kashmiri chili, hung curd, and stone-ground spices, grilled to smoky perfection in clay tandoor.',
        category: 'Starters',
        price: 380,
        discountPrice: 340,
        image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Paneer', 'Hung Curd', 'Kashmiri Chili', 'Bell Peppers', 'Mustard Oil'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 4.9,
        ratingCount: 142,
        spiceLevel: 'Medium',
        preparationTime: '15-20 mins'
      },
      {
        name: 'Ginger Signature Butter Chicken',
        description: 'Succulent boneless chicken tikka simmered in a velvety tomato, cashew, and fenugreek gravy, finished with artisanal churned butter.',
        category: 'Main Course',
        price: 520,
        discountPrice: 480,
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&auto=format&fit=crop&q=80',
        isVeg: false,
        ingredients: ['Tender Chicken', 'Roma Tomatoes', 'Cashew Cream', 'Kasuri Methi', 'Butter'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 5.0,
        ratingCount: 230,
        spiceLevel: 'Medium',
        preparationTime: '20-25 mins'
      },
      {
        name: 'Dum Pukht Veg Biryani',
        description: 'Aromatic long-grain basmati rice slow-cooked in sealed handi with garden-fresh vegetables, saffron, rose water, and caramelized onions.',
        category: 'Indian',
        price: 420,
        discountPrice: 380,
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Aged Basmati Rice', 'Saffron', 'Garden Veggies', 'Mint', 'Kewra Water'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 4.8,
        ratingCount: 184,
        spiceLevel: 'Medium',
        preparationTime: '25 mins'
      },
      {
        name: 'Awadhi Murgh Dum Biryani',
        description: 'Traditional Lucknowi style chicken biryani infused with green cardamom, saffron milk, and tender bone-in chicken cuts, served with burani raita.',
        category: 'Indian',
        price: 540,
        discountPrice: 490,
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=80',
        isVeg: false,
        ingredients: ['Farm Chicken', 'Dehradun Basmati', 'Pure Saffron', 'Fried Shallots', 'Ghee'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 4.9,
        ratingCount: 310,
        spiceLevel: 'Chef Special',
        preparationTime: '25-30 mins'
      },
      {
        name: 'Classic Margherita Woodfire Pizza',
        description: 'San Marzano tomato coulis, fresh buffalo mozzarella, aromatic sweet basil leaves, and a drizzle of cold-pressed extra virgin olive oil on hand-tossed crust.',
        category: 'Pizza',
        price: 460,
        discountPrice: 420,
        image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Sourdough Base', 'San Marzano Tomatoes', 'Fresh Mozzarella', 'Sweet Basil', 'EVOO'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 4.9,
        ratingCount: 165,
        spiceLevel: 'Mild',
        preparationTime: '15 mins'
      },
      {
        name: 'Pollo Piccante Pizza',
        description: 'Wood-fired crust topped with spicy shredded chicken, roasted bell peppers, pickled jalapenos, and melted aged mozzarella.',
        category: 'Pizza',
        price: 560,
        discountPrice: 510,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
        isVeg: false,
        ingredients: ['Spicy Smoked Chicken', 'Roasted Bell Peppers', 'Jalapenos', 'Mozzarella', 'Oregano'],
        isAvailable: true,
        isFeatured: false,
        isBestseller: false,
        rating: 4.7,
        ratingCount: 98,
        spiceLevel: 'Spicy',
        preparationTime: '15-18 mins'
      },
      {
        name: 'Truffle Mushroom Penne Alfredo',
        description: 'Al dente penne pasta tossed in a creamy garlic parmesan sauce with wild shiitake mushrooms and white truffle essence.',
        category: 'Pasta',
        price: 490,
        discountPrice: 440,
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Durum Wheat Penne', 'Wild Mushrooms', 'Parmesan Reggiano', 'Cream', 'Truffle Oil'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 4.8,
        ratingCount: 112,
        spiceLevel: 'Mild',
        preparationTime: '18 mins'
      },
      {
        name: 'Arrabbiata Spaghetti with Herb Meatballs',
        description: 'Spicy fiery tomato and roasted garlic sauce served with succulent hand-rolled chicken herb meatballs and shaved Pecorino.',
        category: 'Pasta',
        price: 530,
        discountPrice: 480,
        image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281161?w=800&auto=format&fit=crop&q=80',
        isVeg: false,
        ingredients: ['Spaghetti', 'San Marzano Sauce', 'Chicken Meatballs', 'Garlic', 'Pecorino'],
        isAvailable: true,
        isFeatured: false,
        isBestseller: false,
        rating: 4.7,
        ratingCount: 76,
        spiceLevel: 'Spicy',
        preparationTime: '20 mins'
      },
      {
        name: 'Dal Makhani Bukhara Style',
        description: 'Whole black lentils slow-simmered over charcoal for 16 hours with vine-ripened tomatoes, garlic, and fresh white butter.',
        category: 'Main Course',
        price: 390,
        discountPrice: 350,
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Black Urad Dal', 'Slow Churned Butter', 'Fresh Cream', 'Tomato Purée', 'Fenugreek'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 4.9,
        ratingCount: 280,
        spiceLevel: 'Mild',
        preparationTime: '15 mins'
      },
      {
        name: 'Chilly Garlic Hakka Noodles',
        description: 'Wok-tossed noodles with shredded bell peppers, spring greens, and crunchy sprouts in our chef special garlic chili reduction.',
        category: 'Chinese',
        price: 340,
        discountPrice: 310,
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Wheat Noodles', 'Spring Onions', 'Garlic Crunch', 'Sichuan Chili', 'Sesame Oil'],
        isAvailable: true,
        isFeatured: false,
        isBestseller: true,
        rating: 4.6,
        ratingCount: 88,
        spiceLevel: 'Spicy',
        preparationTime: '12 mins'
      },
      {
        name: 'Szechuan Crispy Chicken',
        description: 'Golden fried chicken bites glazed in hot Sichuan pepper sauce, scallions, and toasted white sesame seeds.',
        category: 'Chinese',
        price: 430,
        discountPrice: 390,
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&auto=format&fit=crop&q=80',
        isVeg: false,
        ingredients: ['Boneless Chicken', 'Sichuan Peppercorns', 'Red Chilis', 'Dark Soy', 'Spring Greens'],
        isAvailable: true,
        isFeatured: false,
        isBestseller: false,
        rating: 4.7,
        ratingCount: 64,
        spiceLevel: 'Spicy',
        preparationTime: '15 mins'
      },
      {
        name: 'Paneer Chilly Dry',
        description: 'Wok-tossed crisp cottage cheese cubes with colorful bell peppers, green chilies, and light soya sauce.',
        category: 'Chinese',
        price: 360,
        discountPrice: 320,
        image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Paneer', 'Bell Peppers', 'Green Chillies', 'Soy Glaze', 'Sesame'],
        isAvailable: true,
        isFeatured: false,
        isBestseller: false,
        rating: 4.7,
        ratingCount: 92,
        spiceLevel: 'Medium',
        preparationTime: '15 mins'
      },
      {
        name: 'Mysore Masala Dosa Delight',
        description: 'Crisp fermented crepe layered with spicy red garlic chutney, filled with tempered potato mash, served with sambar and trio of coconut chutneys.',
        category: 'Indian',
        price: 260,
        discountPrice: 230,
        image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Rice Batter', 'Mysore Chutney', 'Potato Masala', 'Ghee', 'Gunpowder'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: false,
        rating: 4.8,
        ratingCount: 145,
        spiceLevel: 'Medium',
        preparationTime: '12 mins'
      },
      {
        name: 'Butter Garlic Naan Platter',
        description: 'Piping hot tandoori naan brushed with herb garlic butter and sprinkled with fresh coriander, served directly from the clay oven.',
        category: 'Breads & Rice',
        price: 110,
        discountPrice: 95,
        image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Refined Flour', 'Fresh Garlic', 'Desi Ghee', 'Fresh Coriander'],
        isAvailable: true,
        isFeatured: false,
        isBestseller: true,
        rating: 4.9,
        ratingCount: 340,
        spiceLevel: 'Mild',
        preparationTime: '8 mins'
      },
      {
        name: 'Royal Shahi Gulab Jamun',
        description: 'Golden fried reduced milk dumplings soaked in saffron-infused green cardamom syrup, garnished with 24k silver vark and pistachio slivers.',
        category: 'Desserts',
        price: 240,
        discountPrice: 210,
        image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Khoya', 'Saffron Sugar Syrup', 'Cardamom', 'Pistachios', 'Almonds'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 4.9,
        ratingCount: 210,
        spiceLevel: 'Mild',
        preparationTime: '5 mins'
      },
      {
        name: 'Sizzling Chocolate Walnut Brownie',
        description: 'Warm Belgian fudge brownie served on a smoking cast-iron platter, crowned with rich Madagascar vanilla bean gelato and poured chocolate ganache.',
        category: 'Desserts',
        price: 320,
        discountPrice: 280,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Belgian Dark Chocolate', 'Walnuts', 'Vanilla Gelato', 'Fudge Ganache'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 5.0,
        ratingCount: 188,
        spiceLevel: 'Mild',
        preparationTime: '10 mins'
      },
      {
        name: 'Artisanal Cold Brew Coffee',
        description: '18-hour cold steeped single-estate Arabica beans served over crystal ice rocks with your choice of almond milk or vanilla cream.',
        category: 'Beverages',
        price: 240,
        discountPrice: 210,
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Single Origin Arabica', 'Purified Mineral Water', 'Vanilla Pod', 'Ice'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 4.9,
        ratingCount: 154,
        spiceLevel: 'Mild',
        preparationTime: '5 mins'
      },
      {
        name: 'Ginger Special Hazelnut Frappe',
        description: 'Double shot espresso blended with roasted Piedmont hazelnuts, whole milk, and crowned with whipped cream and caramel drizzle.',
        category: 'Beverages',
        price: 280,
        discountPrice: 250,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Espresso', 'Hazelnut Praline', 'Cream', 'Caramel Drizzle'],
        isAvailable: true,
        isFeatured: false,
        isBestseller: false,
        rating: 4.8,
        ratingCount: 78,
        spiceLevel: 'Mild',
        preparationTime: '7 mins'
      },
      {
        name: 'Fresh Mint Lime Cooler',
        description: 'Crushed garden spearmint, Persian limes, sparkling soda, and organic raw cane syrup over crushed ice.',
        category: 'Beverages',
        price: 210,
        discountPrice: 190,
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Fresh Mint', 'Lime Juice', 'Black Salt', 'Soda Water', 'Cane Sugar'],
        isAvailable: true,
        isFeatured: false,
        isBestseller: false,
        rating: 4.7,
        ratingCount: 96,
        spiceLevel: 'Mild',
        preparationTime: '5 mins'
      },
      {
        name: 'Kadak Masala Kulhad Chai',
        description: 'Traditional slow-brewed Assam CTC tea infused with crushed ginger, green cardamom, cinnamon, and cloves, served in an earthen clay pot.',
        category: 'Beverages',
        price: 130,
        discountPrice: 110,
        image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Assam Leaf Tea', 'Buffalo Milk', 'Fresh Ginger', 'Cardamom', 'Cinnamon'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 4.9,
        ratingCount: 310,
        spiceLevel: 'Mild',
        preparationTime: '8 mins'
      },
      {
        name: 'Crispy Corn & Water Chestnut Pepper Fry',
        description: 'Golden sweet corn kernels and crunchy water chestnuts tossed with crushed black pepper, sea salt, and fresh scallions.',
        category: 'Starters',
        price: 320,
        discountPrice: 290,
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Sweet Corn', 'Water Chestnut', 'Black Peppercorn', 'Scallions'],
        isAvailable: true,
        isFeatured: false,
        isBestseller: false,
        rating: 4.6,
        ratingCount: 52,
        spiceLevel: 'Medium',
        preparationTime: '12 mins'
      },
      {
        name: 'Tandoori Soya Chaap Malai',
        description: 'Tender soya chaap marinated in rich cashew cream, cheese, and roasted cumin, grilled with bell peppers and Spanish onions.',
        category: 'Starters',
        price: 360,
        discountPrice: 320,
        image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Soya Chaap', 'Cashew Paste', 'Fresh Cream', 'Cheese', 'Cardamom'],
        isAvailable: true,
        isFeatured: false,
        isBestseller: true,
        rating: 4.8,
        ratingCount: 115,
        spiceLevel: 'Mild',
        preparationTime: '15 mins'
      },
      {
        name: 'Murgh Malai Tikka Kebab',
        description: 'Melt-in-mouth chicken chunks steeped overnight in cream cheese, white pepper, and royal cumin, charred lightly on skewers.',
        category: 'Starters',
        price: 480,
        discountPrice: 430,
        image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80',
        isVeg: false,
        ingredients: ['Chicken Thighs', 'Processed Cheese', 'Heavy Cream', 'White Pepper', 'Mace'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: true,
        rating: 4.9,
        ratingCount: 178,
        spiceLevel: 'Mild',
        preparationTime: '18 mins'
      },
      {
        name: 'Tiramisu Della Nonna',
        description: 'Classic Venetian recipe with espresso-soaked savoiardi ladyfingers, velvety mascarpone cream, and Dutch processed dark cocoa.',
        category: 'Desserts',
        price: 360,
        discountPrice: 320,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop&q=80',
        isVeg: true,
        ingredients: ['Mascarpone Cheese', 'Espresso Extract', 'Ladyfingers', 'Cocoa Powder'],
        isAvailable: true,
        isFeatured: true,
        isBestseller: false,
        rating: 4.9,
        ratingCount: 130,
        spiceLevel: 'Mild',
        preparationTime: '5 mins'
      }
    ];
    const menuItemsData = rawMenuItemsData.map(item => ({ ...item, slug: slugify(item.name) }));
    await MenuItem.insertMany(menuItemsData);
    console.log('[Seed] 24 Menu Items seeded.');

    // 4. Create 8 Gallery Images
    const galleryData = [
      {
        title: 'Luxurious Golden Grand Dining Room',
        category: 'Restaurant Interior',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80',
        caption: 'Warm amber chandeliers, velvet seating, and plush gold-accented architecture designed for intimacy.',
        isFeatured: true,
        order: 1
      },
      {
        title: 'Tandoor Mastery in Action',
        category: 'Kitchen & Chefs',
        imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&auto=format&fit=crop&q=80',
        caption: 'Executive chefs handcrafting artisanal breads and smoky kebabs over open clay ovens.',
        isFeatured: true,
        order: 2
      },
      {
        title: 'Royal Biryani Masterpiece',
        category: 'Special Dishes',
        imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&auto=format&fit=crop&q=80',
        caption: 'Slow dum-cooked basmati rice layered with aromatic spices and golden saffron threads.',
        isFeatured: true,
        order: 3
      },
      {
        title: 'Woodfired Neapolitan Pizza Craft',
        category: 'Food Photography',
        imageUrl: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=1200&auto=format&fit=crop&q=80',
        caption: 'Crisp bubbled crust fresh from our 450°C woodstone oven.',
        isFeatured: true,
        order: 4
      },
      {
        title: 'Intimate Candlelit Celebrations',
        category: 'Events & Celebrations',
        imageUrl: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&auto=format&fit=crop&q=80',
        caption: 'Tailored private event setup with floral centerpieces and ambient lighting.',
        isFeatured: true,
        order: 5
      },
      {
        title: 'Laughter Over Great Food',
        category: 'Customer Moments',
        imageUrl: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1200&auto=format&fit=crop&q=80',
        caption: 'Friends and families creating lifelong memories over our multi-cuisine spread.',
        isFeatured: true,
        order: 6
      },
      {
        title: 'Artisanal Bar & Mocktail Lounge',
        category: 'Restaurant Interior',
        imageUrl: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=1200&auto=format&fit=crop&q=80',
        caption: 'Sleek black marble bar with gold barstools and handcrafted seasonal botanicals.',
        isFeatured: false,
        order: 7
      },
      {
        title: 'Signature Sizzling Dessert Experience',
        category: 'Special Dishes',
        imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1200&auto=format&fit=crop&q=80',
        caption: 'Belgian fudge brownie finished table-side with hot chocolate ganache pour.',
        isFeatured: true,
        order: 8
      }
    ];
    await Gallery.insertMany(galleryData);
    console.log('[Seed] 8 Gallery Images seeded.');

    // 5. Create 8 Services
    const servicesData = [
      {
        title: 'Dine-In Experience',
        shortDescription: 'Unmatched culinary indulgence with royal hospitality and ambient lighting.',
        fullDescription: 'Immerse your senses in a luxurious atmosphere where every table receives personalized attention, curated wine & mocktail pairings, and dishes prepared with utmost culinary precision.',
        icon: 'Utensils',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
        features: ['Ambient Black & Gold Decor', 'Live Instrumental Music', 'Sommelier & Mocktail Pairings', 'Personalized Server Assistance'],
        order: 1
      },
      {
        title: 'Family Dining',
        shortDescription: 'Spacious, comfortable seating designed to bring generations together over delicious food.',
        fullDescription: 'Celebrate togetherness with generous sharing platters, kid-friendly culinary options, and plush banquet seating designed for large family gatherings.',
        icon: 'Users',
        image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800&auto=format&fit=crop&q=80',
        features: ['Large Round Booths', 'Custom Kids Menu', 'Multi-Cuisine Variety for Everyone', 'Dedicated Family Attendants'],
        order: 2
      },
      {
        title: 'Birthday Celebrations',
        shortDescription: 'Custom party setups, bespoke cake ceremonies, and photo-ready decor.',
        fullDescription: 'Make your milestones sparkle. From golden balloon arches and custom printed menus to bespoke gourmet cakes created by our pastry chef, we make birthdays unforgettable.',
        icon: 'Sparkles',
        image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&auto=format&fit=crop&q=80',
        features: ['Custom Dessert Platter', 'Surprise Sparkler Sparkle Presentation', 'Themed Table Styling', 'Dedicated Event Coordinator'],
        order: 3
      },
      {
        title: 'Private Parties',
        shortDescription: 'Exclusive private dining rooms with private sound systems and tailored menus.',
        fullDescription: 'Host your intimate anniversary, engagement, or VIP dinner in complete privacy. Our mezzanine private dining lounge accommodates up to 40 esteemed guests.',
        icon: 'Wine',
        image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&auto=format&fit=crop&q=80',
        features: ['Private Lounge Access', 'Bespoke Set Menus', 'Independent Sound Controls', 'Private Bar Setup'],
        order: 4
      },
      {
        title: 'Corporate Events',
        shortDescription: 'Sophisticated luncheon and dinner arrangements for business excellence.',
        fullDescription: 'Impress clients and celebrate team achievements with discreet service, high-speed Wi-Fi, presentation screens, and prompt multi-course business lunches.',
        icon: 'Briefcase',
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80',
        features: ['Audio/Visual Presentation Screen', 'Express Executive Lunch Menus', 'Invoice & Corporate Billing', 'High-speed Fiber Wi-Fi'],
        order: 5
      },
      {
        title: 'Table Reservations',
        shortDescription: 'Instant guaranteed table bookings with real-time confirmation codes.',
        fullDescription: 'Skip the waiting lines. Reserve your preferred seating zone—from candlelit terrace tables to cozy velvet booths—using our seamless online reservation system.',
        icon: 'Calendar',
        image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&auto=format&fit=crop&q=80',
        features: ['Instant Confirmation SMS & Email', 'Terrace / Indoor Zone Choice', 'Zero Waiting Time Guarantee', 'Special Dietary Accommodation'],
        order: 6
      },
      {
        title: 'Takeaway Services',
        shortDescription: 'Eco-friendly premium hot-pack containers keeping food fresh to your doorstep.',
        fullDescription: 'Savor Ginger favorites in the comfort of your home. Packaged in biodegradable thermal containers that preserve aroma, heat, and texture without compromise.',
        icon: 'ShoppingBag',
        image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=800&auto=format&fit=crop&q=80',
        features: ['Leakproof Thermal Packaging', 'Curbside Pick-up Option', 'Real-time Kitchen Prep Alerts', 'Free Condiment Packs'],
        order: 7
      },
      {
        title: 'Outdoor Catering Services',
        shortDescription: 'Five-star catering for weddings, conventions, and royal celebrations.',
        fullDescription: 'Bring Ginger’s signature flavors and white-glove hospitality directly to your venue. We cater gatherings from 50 to 1,500 guests with live culinary stations.',
        icon: 'Truck',
        image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800&auto=format&fit=crop&q=80',
        features: ['Live Tandoor & Pasta Stations', 'Uniformed Service Crew', 'Silverware & Crockery Provided', 'Customized Dietary Menus'],
        order: 8
      }
    ];
    await Service.insertMany(servicesData);
    console.log('[Seed] 8 Services seeded.');

    // 6. Create 5 Testimonials
    const testimonialsData = [
      {
        customerName: 'Aarav Singhania',
        role: 'Food & Lifestyle Critic',
        rating: 5,
        comment: 'Ginger Cafe • Kitchen is a revelation! The Butter Chicken has that rare silkiness reminiscent of old Delhi royal kitchens, while the black-and-gold ambience makes every visit feel like a gala celebration.',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
        isFeatured: true,
        approved: true
      },
      {
        customerName: 'Dr. Meera Kapoor',
        role: 'Verified Food Connoisseur',
        rating: 5,
        comment: 'We hosted my father’s 70th birthday here, and the attention to detail blew us away. The staff treated our family like royalty, and the Truffle Mushroom Pasta was genuinely world class.',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80',
        isFeatured: true,
        approved: true
      },
      {
        customerName: 'Vikramaditya Roy',
        role: 'Architect & Interior Designer',
        rating: 5,
        comment: 'The lighting, acoustics, and gold-trimmed interiors are simply sublime. You rarely find a restaurant where the aesthetics and food quality match with such effortless sophistication.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
        isFeatured: true,
        approved: true
      },
      {
        customerName: 'Ananya Deshmukh',
        role: 'Local Resident & Regular Diner',
        rating: 5,
        comment: 'The Woodfire Margherita and Artisanal Cold Brew are my weekly ritual. Ginger is easily the finest dining spot in the city. Eat, Relax, Repeat is truly accurate!',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        isFeatured: true,
        approved: true
      },
      {
        customerName: 'Rohan & Priyanshi',
        role: 'Anniversary Diners',
        rating: 5,
        comment: 'We booked a corner candlelit table for our 5th anniversary. The complimentary chocolate dessert, rose presentation, and flawless live acoustic music made our evening magical.',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=80',
        isFeatured: true,
        approved: true
      }
    ];
    await Testimonial.insertMany(testimonialsData);
    console.log('[Seed] 5 Testimonials seeded.');

    // 7. Create 3 Special Offers
    const offersData = [
      {
        title: 'Grand Welcome Feast',
        code: 'GINGER20',
        discountPercent: 20,
        discountAmount: 0,
        description: 'Enjoy a flat 20% privilege savings on your entire food bill on your first table reservation with us.',
        validUntil: new Date('2027-12-31'),
        terms: ['Valid for all first-time online table reservations', 'Applicable on food items only', 'Cannot be combined with corporate discounts'],
        bannerImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
        isActive: true
      },
      {
        title: 'Weekend Royal Celebration',
        code: 'ROYALWEEKEND',
        discountPercent: 15,
        discountAmount: 0,
        description: 'Complimentary chef special dessert platter and 15% discount for reservations of 4 or more guests every Friday to Sunday.',
        validUntil: new Date('2027-12-31'),
        terms: ['Minimum party of 4 guests required', 'Advance booking required via website', 'Valid on Friday, Saturday, and Sunday dinners'],
        bannerImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80',
        isActive: true
      },
      {
        title: 'Artisanal Coffee & Dessert Hours',
        code: 'SWEETHOUR',
        discountPercent: 25,
        discountAmount: 0,
        description: '25% off on all artisanal handcrafted coffees, mocktails, and pastry delicacies between 3:00 PM and 6:00 PM daily.',
        validUntil: new Date('2027-12-31'),
        terms: ['Valid daily from 3:00 PM to 6:00 PM', 'Dine-in and takeaway orders', 'Applicable to Beverage and Dessert categories'],
        bannerImage: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&auto=format&fit=crop&q=80',
        isActive: true
      }
    ];
    await Offer.insertMany(offersData);
    console.log('[Seed] 3 Offers seeded.');

    // 8. Create About Us Data
    await About.create({
      brandName: 'Ginger Cafe • Kitchen',
      tagline: 'Eat • Relax • Repeat',
      shortIntro: 'Where culinary passion meets sophisticated black-and-gold indulgence. A multi-cuisine haven designed to turn dining into an unforgettable sensory journey.',
      story: 'Established with a bold vision to redefine modern restaurant culture, Ginger Cafe • Kitchen unites centuries-old Indian culinary wisdom with contemporary European craftsmanship. From charcoal tandoors to Italian wood-fired ovens, our kitchen is an altar of honest flavors, unhurried cooking, and genuine heartfelt hospitality.',
      mission: 'To craft every dish with pure authenticity, source the highest grade sustainable ingredients, and curate an intimate space where guests can unwind, celebrate, and create cherished memories.',
      vision: 'To stand as the premier multi-cuisine culinary destination renowned for unwavering consistency, royal elegance, and boundary-pushing gastronomy.',
      foodPhilosophy: 'We believe genuine flavor cannot be rushed. Our dals simmer overnight; our doughs ferment naturally for 36 hours; our spices are freshly roasted and hand-ground every single morning. No shortcuts, no compromises.',
      stats: [
        { label: 'Happy Diners Served', value: '75,000+', icon: 'Users' },
        { label: 'Chef-Crafted Delicacies', value: '140+', icon: 'Utensils' },
        { label: 'Culinary Awards Won', value: '18+', icon: 'Award' },
        { label: 'Google & Zomato Rating', value: '4.9 ★', icon: 'Star' }
      ],
      chefs: [
        {
          name: 'Chef Ranveer Varma',
          role: 'Executive Master Chef',
          experience: '18+ Years Experience',
          bio: 'Trained in royal Awadhi kitchens and Parisian culinary academies, Chef Ranveer brings a rare synthesis of slow Indian dum cooking and modern French presentation.',
          image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&auto=format&fit=crop&q=80'
        },
        {
          name: 'Chef Marco Bellini',
          role: 'Head of Italian & Pastry Craft',
          experience: '14+ Years Experience',
          bio: 'Hailing from Florence, Chef Marco oversees our sourdough pizzas, handmade artisanal pastas, and delicate desserts with uncompromising Italian pride.',
          image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=600&auto=format&fit=crop&q=80'
        },
        {
          name: 'Chef Priya Nambiar',
          role: 'Senior Sous & Tandoor Specialist',
          experience: '11+ Years Experience',
          bio: 'Renowned for her deep understanding of regional spice balances, Chef Priya crafts marinades and smoky tandoori kebabs celebrated across the city.',
          image: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=600&auto=format&fit=crop&q=80'
        }
      ],
      interiorImages: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800&auto=format&fit=crop&q=80'
      ],
      openingHours: [
        { days: 'Monday – Thursday', hours: '11:00 AM – 11:30 PM' },
        { days: 'Friday – Saturday', hours: '11:00 AM – 01:00 AM (Late Night Dining)' },
        { days: 'Sunday', hours: '10:30 AM – 11:30 PM (Sunday Brunch from 10:30 AM)' }
      ],
      contactInfo: {
        address: 'Plot 42, Grand Boulevard, Sector 18, City Center, New Delhi 110001',
        phone: '+91 98765 43210',
        email: 'reservations@gingercafe.com',
        whatsapp: '+919876543210',
        mapQuery: 'Connaught Place, New Delhi'
      }
    });
    console.log('[Seed] About Us content seeded.');

    // 9. Create 2 Sample Reservations
    await Reservation.create([
      {
        bookingReference: 'GNT-749201',
        customerName: 'Aditya Sharma',
        email: 'aditya.sharma@example.com',
        phone: '+91 98112 34567',
        reservationDate: '2026-12-05',
        reservationTime: '20:00',
        guests: 4,
        seatingPreference: 'Main Dining Hall',
        specialRequests: 'Celebrating wedding anniversary. Quiet table preferred.',
        status: 'Confirmed'
      },
      {
        bookingReference: 'GNT-318492',
        customerName: 'Pooja Verma',
        email: 'pooja.verma@example.com',
        phone: '+91 97234 56789',
        reservationDate: '2026-12-08',
        reservationTime: '19:30',
        guests: 2,
        seatingPreference: 'Outdoor Terrace',
        specialRequests: 'Window seat if available.',
        status: 'Pending'
      }
    ]);
    console.log('[Seed] Sample Reservations seeded.');

    console.log('[Seed] Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]', error);
    process.exit(1);
  }
};

seedDatabase();
