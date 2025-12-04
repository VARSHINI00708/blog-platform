const fs = require('fs');
const path = require('path');

const envContent = `MONGODB_URI=mongodb+srv://varsh07:VARSHINI07@m0.yltemfd.mongodb.net/blog?retryWrites=true&w=majority
JWT_SECRET=complex_secret_key_7482910482019384
`;

const filePath = path.join(__dirname, '.env.local');

try {
    fs.writeFileSync(filePath, envContent, { encoding: 'utf8' });
    console.log('Successfully updated .env.local with correct MongoDB URI');
    console.log('Please restart your dev server (Ctrl+C then npm run dev)');
} catch (error) {
    console.error('Failed to write .env.local:', error);
}
