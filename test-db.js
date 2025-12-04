const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

console.log('Testing DB Connection...');
console.log('URI present:', !!MONGODB_URI);

if (!MONGODB_URI) {
    console.error('MONGODB_URI is missing');
    process.exit(1);
}

async function testConnection() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Successfully connected to MongoDB');
        await mongoose.connection.close();
    } catch (error) {
        console.error('Connection failed:', error);
    }
}

testConnection();
