const fs = require('fs');
const path = require('path');

const envContent = `MONGODB_URI=mongodb+srv://admin:admin@cluster0.mongodb.net/blog-platform?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here
`;

const filePath = path.join(__dirname, '.env.local');

try {
    fs.writeFileSync(filePath, envContent, { encoding: 'utf8' });
    console.log('Successfully wrote .env.local');
} catch (error) {
    console.error('Failed to write .env.local:', error);
}
