require('dotenv').config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

console.log('=== CURRENT MODE ===');
console.log('MODE:', process.env.MODE);
console.log('NAME:', process.env.NAME);
console.log('===================');