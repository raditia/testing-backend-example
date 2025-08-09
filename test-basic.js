// Basic test to verify the app structure loads without errors
// This test runs without connecting to the database

console.log('🧪 Testing basic app structure...');

try {
  // Test if main app loads
  const { app, pool } = require('./src/app');
  console.log('✅ App structure loads successfully');
  console.log('✅ Database pool exports successfully');
  
  // Test if all models can be loaded
  const User = require('./src/models/User');
  console.log('✅ User model loads successfully');
  
  // Test if all controllers can be loaded
  const authController = require('./src/controllers/authController');
  const userController = require('./src/controllers/userController');
  console.log('✅ Controllers load successfully');
  
  // Test if middleware loads
  const authMiddleware = require('./src/middleware/auth');
  console.log('✅ Middleware loads successfully');
  
  // Test if routes load
  const authRoutes = require('./src/routes/authRoutes');
  const userRoutes = require('./src/routes/userRoutes');
  console.log('✅ Routes load successfully');
  
  console.log('\n🎉 All basic tests passed! Your backend boilerplate is ready.');
  console.log('\nNext steps:');
  console.log('1. Configure your .env file with database credentials');
  console.log('2. Create your PostgreSQL database');
  console.log('3. Run: npm run setup-db');
  console.log('4. Run: npm run dev');
  
} catch (error) {
  console.error('❌ Error in basic test:', error.message);
  console.error('\nStack trace:', error.stack);
  process.exit(1);
}
