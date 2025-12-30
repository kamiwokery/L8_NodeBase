require('dotenv').config(); 
console.log('=== ИНФОРМАЦИЯ О СТУДЕНТЕ ==='); 
console.log('Имя:', process.env.FIRST_NAME); 
console.log('Фамилия:', process.env.LAST_NAME); 
console.log('Номер группы:', process.env.GROUP_NUMBER); 
console.log('Номер в журнале:', process.env.STUDENT_NUMBER); 
