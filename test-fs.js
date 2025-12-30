const fsModule = require('./fs-module');

console.log('TEST FS MODULE START');

fsModule.createFolderSync('test-folder');
fsModule.writeFileSync('test-folder/test.txt', 'Hello World 123! ABC');
const content = fsModule.readFileSync('test-folder/test.txt');
console.log('READ:', content);

fsModule.cleanFileSync('test-folder/test.txt');
const cleanedContent = fsModule.readFileSync('test-folder/test.txt');
console.log('CLEANED:', cleanedContent);

fsModule.copyFileSync('test-folder/test.txt', 'test-folder/copy.txt');

const allFiles = fsModule.getAllFilesSync();
console.log('FOUND FILES:', allFiles.length);

fsModule.readFileAsync('test-folder/test.txt', (err, data) => {
  if (err) {
    console.error('ASYNC ERROR:', err.message);
  } else {
    console.log('ASYNC READ OK');
  }
});

console.log('TEST FS MODULE END');
console.log('Folder test-folder created for check');