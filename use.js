const { sortStringsIgnoreSpaces } = require('./sort-module');
const { fetchData } = require('./fetch-module');
const fsModule = require('./fs-module');

async function main() {
  console.log('=== START USE.JS ===\n');

  // 1. Загрузка users с JSONPlaceholder
  console.log('1. Loading users...');
  const usersResult = await fetchData('https://jsonplaceholder.typicode.com/users');
  
  if (usersResult.error) {
    console.error('Error:', usersResult.error);
    return;
  }

  console.log(`Loaded ${usersResult.data.length} users\n`);

  // 2. Сортировка по именам
  const userNames = usersResult.data.map(user => user.name);
  const sortedNames = sortStringsIgnoreSpaces(userNames);
  
  console.log('2. Sorted names (first 5):');
  sortedNames.slice(0, 5).forEach(name => console.log('  -', name));
  console.log();

  // 3. Создание структуры папок
  console.log('3. Creating folder structure...');
  fsModule.createFolderSync('users');
  
  // 4. Запись имён в файл
  const namesContent = sortedNames.join('\n');
  fsModule.writeFileSync('users/names.txt', namesContent);
  console.log('   Created: users/names.txt');

  // 5. Запись email в файл
  const emails = usersResult.data.map(user => user.email);
  const emailsContent = emails.join('\n');
  fsModule.writeFileSync('users/emails.txt', emailsContent);
  console.log('   Created: users/emails.txt');

  console.log('\n=== USE.JS COMPLETE ===');
  console.log('Check folder "users" for created files');
}

main();