const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('../models/Category');
const Product = require('../models/Product');

dotenv.config();

const categories = [
  {
    name: 'Cold Drinks & Juices',
    slug: 'cold-drinks-juices',
    description: 'Refreshing cold drinks and juices',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300',
    displayOrder: 1,
  },
  {
    name: 'Energy & Soft Drinks',
    slug: 'energy-soft-drinks',
    description: 'Energy drinks and carbonated beverages',
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=300',
    displayOrder: 2,
  },
  {
    name: 'Tea & Coffee',
    slug: 'tea-coffee',
    description: 'Tea, coffee and hot beverages',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=300',
    displayOrder: 3,
  },
  {
    name: 'Milk & Dairy Drinks',
    slug: 'milk-dairy-drinks',
    description: 'Fresh milk and dairy beverages',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300',
    displayOrder: 4,
  },
  {
    name: 'Health Drinks',
    slug: 'health-drinks',
    description: 'Nutritious health and protein drinks',
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=300',
    displayOrder: 5,
  },
  {
    name: 'Water & Ice',
    slug: 'water-ice',
    description: 'Packaged drinking water',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300',
    displayOrder: 6,
  },
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Insert categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`Created ${createdCategories.length} categories`);

    // Create products for each category
    const products = [];

    // Cold Drinks & Juices
    const coldDrinksCategory = createdCategories.find(c => c.slug === 'cold-drinks-juices');
    products.push(
      {
        name: 'Real Fruit Juice - Mixed Fruit',
        description: 'Real mixed fruit juice made with real fruit pulp',
        price: 120,
        originalPrice: 140,
        discount: 14,
        category: coldDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300',
        brand: 'Real',
        size: '1',
        unit: 'l',
        stock: 50,
        rating: 4.5,
        reviewCount: 234,
        tags: ['juice', 'fruit', 'healthy'],
      },
      {
        name: 'Tropicana Orange Juice',
        description: '100% orange juice with no added sugar',
        price: 99,
        originalPrice: 110,
        discount: 10,
        category: coldDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300',
        brand: 'Tropicana',
        size: '1',
        unit: 'l',
        stock: 40,
        rating: 4.7,
        reviewCount: 456,
        tags: ['juice', 'orange', 'vitamin-c'],
      },
      {
        name: 'Paper Boat Aamras',
        description: 'Traditional Indian mango drink',
        price: 30,
        originalPrice: 35,
        discount: 14,
        category: coldDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=300',
        brand: 'Paper Boat',
        size: '250',
        unit: 'ml',
        stock: 100,
        rating: 4.6,
        reviewCount: 789,
        tags: ['mango', 'traditional', 'indian'],
      },
      {
        name: 'Maaza Mango Drink',
        description: 'Delicious mango flavored drink',
        price: 40,
        originalPrice: 45,
        discount: 11,
        category: coldDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300',
        brand: 'Maaza',
        size: '600',
        unit: 'ml',
        stock: 60,
        rating: 4.3,
        reviewCount: 234,
        tags: ['mango', 'fruit-drink'],
      },
    );

    // Energy & Soft Drinks
    const energyDrinksCategory = createdCategories.find(c => c.slug === 'energy-soft-drinks');
    products.push(
      {
        name: 'Coca-Cola',
        description: 'Classic Coca-Cola soft drink',
        price: 40,
        originalPrice: 42,
        discount: 5,
        category: energyDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=300',
        brand: 'Coca-Cola',
        size: '750',
        unit: 'ml',
        stock: 80,
        rating: 4.5,
        reviewCount: 1234,
        tags: ['cola', 'carbonated', 'classic'],
      },
      {
        name: 'Pepsi Black',
        description: 'Zero sugar Pepsi',
        price: 40,
        originalPrice: 42,
        discount: 5,
        category: energyDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=300',
        brand: 'Pepsi',
        size: '750',
        unit: 'ml',
        stock: 75,
        rating: 4.4,
        reviewCount: 987,
        tags: ['pepsi', 'zero-sugar', 'carbonated'],
      },
      {
        name: 'Red Bull Energy Drink',
        description: 'Energy drink with caffeine and taurine',
        price: 125,
        originalPrice: 140,
        discount: 11,
        category: energyDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300',
        brand: 'Red Bull',
        size: '250',
        unit: 'ml',
        stock: 45,
        rating: 4.6,
        reviewCount: 567,
        tags: ['energy', 'caffeine', 'boost'],
      },
      {
        name: 'Sprite Lime Flavored Soft Drink',
        description: 'Refreshing lemon-lime flavored drink',
        price: 40,
        originalPrice: 42,
        discount: 5,
        category: energyDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=300',
        brand: 'Sprite',
        size: '750',
        unit: 'ml',
        stock: 70,
        rating: 4.5,
        reviewCount: 876,
        tags: ['lemon-lime', 'refreshing', 'carbonated'],
      },
      {
        name: 'Monster Energy',
        description: 'High caffeine energy drink',
        price: 150,
        originalPrice: 165,
        discount: 9,
        category: energyDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=300',
        brand: 'Monster',
        size: '500',
        unit: 'ml',
        stock: 35,
        rating: 4.7,
        reviewCount: 432,
        tags: ['energy', 'caffeine', 'performance'],
      },
    );

    // Tea & Coffee
    const teaCoffeeCategory = createdCategories.find(c => c.slug === 'tea-coffee');
    products.push(
      {
        name: 'Nescafe Classic Coffee',
        description: 'Pure instant coffee',
        price: 320,
        originalPrice: 350,
        discount: 9,
        category: teaCoffeeCategory._id,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300',
        brand: 'Nescafe',
        size: '200',
        unit: 'g',
        stock: 55,
        rating: 4.6,
        reviewCount: 1543,
        tags: ['coffee', 'instant', 'aromatic'],
      },
      {
        name: 'Tata Tea Gold',
        description: 'Premium tea leaves blend',
        price: 240,
        originalPrice: 260,
        discount: 8,
        category: teaCoffeeCategory._id,
        image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=300',
        brand: 'Tata Tea',
        size: '500',
        unit: 'g',
        stock: 60,
        rating: 4.7,
        reviewCount: 2341,
        tags: ['tea', 'premium', 'aromatic'],
      },
      {
        name: 'Bru Instant Coffee',
        description: 'Rich and aromatic instant coffee',
        price: 285,
        originalPrice: 310,
        discount: 8,
        category: teaCoffeeCategory._id,
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300',
        brand: 'Bru',
        size: '200',
        unit: 'g',
        stock: 50,
        rating: 4.5,
        reviewCount: 987,
        tags: ['coffee', 'instant', 'rich'],
      },
      {
        name: 'Lipton Green Tea',
        description: 'Refreshing green tea bags',
        price: 180,
        originalPrice: 200,
        discount: 10,
        category: teaCoffeeCategory._id,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300',
        brand: 'Lipton',
        size: '100',
        unit: 'pcs',
        stock: 70,
        rating: 4.4,
        reviewCount: 1234,
        tags: ['green-tea', 'healthy', 'antioxidants'],
      },
    );

    // Milk & Dairy Drinks
    const milkDairyCategory = createdCategories.find(c => c.slug === 'milk-dairy-drinks');
    products.push(
      {
        name: 'Amul Taaza Toned Milk',
        description: 'Fresh toned milk',
        price: 58,
        originalPrice: 60,
        discount: 3,
        category: milkDairyCategory._id,
        image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300',
        brand: 'Amul',
        size: '1',
        unit: 'l',
        stock: 90,
        rating: 4.8,
        reviewCount: 3456,
        tags: ['milk', 'dairy', 'fresh'],
      },
      {
        name: 'Mother Dairy Full Cream Milk',
        description: 'Rich and creamy full cream milk',
        price: 66,
        originalPrice: 68,
        discount: 3,
        category: milkDairyCategory._id,
        image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300',
        brand: 'Mother Dairy',
        size: '1',
        unit: 'l',
        stock: 85,
        rating: 4.7,
        reviewCount: 2876,
        tags: ['milk', 'full-cream', 'rich'],
      },
      {
        name: 'Yakult Probiotic Drink',
        description: 'Probiotic fermented milk drink',
        price: 140,
        originalPrice: 150,
        discount: 7,
        category: milkDairyCategory._id,
        image: 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=300',
        brand: 'Yakult',
        size: '5',
        unit: 'pack',
        stock: 40,
        rating: 4.6,
        reviewCount: 567,
        tags: ['probiotic', 'healthy', 'fermented'],
      },
      {
        name: 'Amul Kool Kesar',
        description: 'Delicious kesar flavored milk drink',
        price: 20,
        originalPrice: 22,
        discount: 9,
        category: milkDairyCategory._id,
        image: 'https://images.unsplash.com/photo-1628408393458-c1de628c5315?w=300',
        brand: 'Amul',
        size: '200',
        unit: 'ml',
        stock: 100,
        rating: 4.5,
        reviewCount: 1234,
        tags: ['kesar', 'flavored', 'sweet'],
      },
    );

    // Health Drinks
    const healthDrinksCategory = createdCategories.find(c => c.slug === 'health-drinks');
    products.push(
      {
        name: 'Horlicks Health Drink',
        description: 'Nutrition drink for strength',
        price: 385,
        originalPrice: 420,
        discount: 8,
        category: healthDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=300',
        brand: 'Horlicks',
        size: '500',
        unit: 'g',
        stock: 45,
        rating: 4.6,
        reviewCount: 2345,
        tags: ['nutrition', 'health', 'protein'],
      },
      {
        name: 'Bournvita Health Drink',
        description: 'Chocolate health drink',
        price: 370,
        originalPrice: 400,
        discount: 8,
        category: healthDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300',
        brand: 'Bournvita',
        size: '500',
        unit: 'g',
        stock: 50,
        rating: 4.7,
        reviewCount: 3456,
        tags: ['chocolate', 'nutrition', 'energy'],
      },
      {
        name: 'Boost Health Drink',
        description: 'Energy boosting health drink',
        price: 360,
        originalPrice: 390,
        discount: 8,
        category: healthDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1622484211019-7b37a83f0e10?w=300',
        brand: 'Boost',
        size: '500',
        unit: 'g',
        stock: 55,
        rating: 4.5,
        reviewCount: 1987,
        tags: ['energy', 'health', 'stamina'],
      },
      {
        name: 'Protinex Original',
        description: 'High protein nutritional supplement',
        price: 520,
        originalPrice: 560,
        discount: 7,
        category: healthDrinksCategory._id,
        image: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=300',
        brand: 'Protinex',
        size: '400',
        unit: 'g',
        stock: 30,
        rating: 4.4,
        reviewCount: 876,
        tags: ['protein', 'supplement', 'nutrition'],
      },
    );

    // Water & Ice
    const waterCategory = createdCategories.find(c => c.slug === 'water-ice');
    products.push(
      {
        name: 'Bisleri Mineral Water',
        description: 'Pure and safe mineral water',
        price: 20,
        originalPrice: 20,
        discount: 0,
        category: waterCategory._id,
        image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300',
        brand: 'Bisleri',
        size: '1',
        unit: 'l',
        stock: 200,
        rating: 4.7,
        reviewCount: 5678,
        tags: ['water', 'mineral', 'pure'],
      },
      {
        name: 'Kinley Packaged Drinking Water',
        description: 'Trusted packaged drinking water',
        price: 20,
        originalPrice: 20,
        discount: 0,
        category: waterCategory._id,
        image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=300',
        brand: 'Kinley',
        size: '1',
        unit: 'l',
        stock: 180,
        rating: 4.6,
        reviewCount: 4567,
        tags: ['water', 'packaged', 'safe'],
      },
      {
        name: 'Aquafina Drinking Water',
        description: 'Purified drinking water',
        price: 20,
        originalPrice: 20,
        discount: 0,
        category: waterCategory._id,
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300',
        brand: 'Aquafina',
        size: '1',
        unit: 'l',
        stock: 190,
        rating: 4.6,
        reviewCount: 3456,
        tags: ['water', 'pure', 'refreshing'],
      },
      {
        name: 'Himalayan Natural Mineral Water',
        description: 'Natural mineral water from the Himalayas',
        price: 40,
        originalPrice: 45,
        discount: 11,
        category: waterCategory._id,
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300',
        brand: 'Himalayan',
        size: '1',
        unit: 'l',
        stock: 60,
        rating: 4.8,
        reviewCount: 2345,
        tags: ['mineral', 'natural', 'himalayan'],
      },
    );

    // Insert all products
    const createdProducts = await Product.insertMany(products);
    console.log(`Created ${createdProducts.length} products`);

    console.log('\nDatabase seeded successfully!');
    console.log(`Total Categories: ${createdCategories.length}`);
    console.log(`Total Products: ${createdProducts.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
