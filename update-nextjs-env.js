const fs = require('fs');
const path = require('path');

const envContent = `MONGODB_URI=mongodb+srv://varsh07:VARSHINI07@m0.yltemfd.mongodb.net/blog?retryWrites=true&w=majority
JWT_SECRET=complex_secret_key_7482910482019384
`;

const filePath = path.join(__dirname, 'Next.js', '.env.local');

try {
    fs.writeFileSync(filePath, envContent, { encoding: 'utf8' });
    console.log('Successfully updated Next.js/.env.local with correct MongoDB URI');
} catch (error) {
    console.error('Failed to write Next.js/.env.local:', error);
}
