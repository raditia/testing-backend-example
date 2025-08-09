#!/bin/bash

echo "🚀 Setting up Backend Boilerplate..."

# Fix npm permissions
echo "📝 Fixing npm permissions..."
sudo chown -R $(whoami) ~/.npm

# Clear npm cache
echo "🧹 Cleaning npm cache..."
npm cache clean --force

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env file from example
if [ ! -f .env ]; then
    echo "🔧 Creating .env file..."
    cp .env.example .env
    echo "✅ Created .env file. Please update it with your database credentials."
else
    echo "ℹ️  .env file already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env with your database credentials"
echo "2. Create your PostgreSQL database"
echo "3. Run 'npm run setup-db' to create tables"
echo "4. Run 'npm run dev' to start the development server"
echo ""
echo "Happy coding! 🚀"
