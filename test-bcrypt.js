const bcrypt = require('bcryptjs');

console.log('=== TEST BCRYPT ===');

const passwords = [
  'password1', 'password2', 'password3', 'password4', 'password5',
  'password6', 'password7', 'password8', 'password9', 'password10',
  'password11', 'password12', 'password13'
];

console.log(`Hashing ${passwords.length} passwords...\n`);

passwords.forEach((password, index) => {
  const startTime = Date.now();
  
  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync(password, salt);
  
  const endTime = Date.now();
  const timeTaken = endTime - startTime;
  
  console.log(`Password ${index + 1}: ${timeTaken}ms`);
});

console.log('\n=== TEST DONE ===');
console.log('Note: Time varies due to CPU load and bcrypt complexity');