const fs = require('fs');
const path = require('path');

// Create .env.local file if it doesn't exist
const envPath = path.join(__dirname, '..', '.env.local');
const envContent = `# API Configuration
API_URL=http://localhost:5000/api

# Development settings
NODE_ENV=development
`;

if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env.local file');
} else {
  console.log('ℹ️  .env.local file already exists');
}

console.log('🚀 Frontend setup complete!');
console.log('📝 Make sure your backend server is running on port 5000');
console.log('🔑 Demo login credentials:');
console.log('   Email: user1@example.com');
console.log('   Password: password1');
console.log('');
console.log('💻 To start the development server, run:');
console.log('   npm run dev');
