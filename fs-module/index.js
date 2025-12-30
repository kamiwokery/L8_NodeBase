// File System Module 
const fs = require('fs');
const path = require('path');

function writeFileSync(filePath, content) {
  try {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`OK write: ${filePath}`);
    return true;
  } catch (error) {
    console.error(`FAIL write: ${error.message}`);
    return false;
  }
}

function readFileSync(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    console.log(`OK read: ${filePath}`);
    return content;
  } catch (error) {
    console.error(`FAIL read: ${error.message}`);
    return null;
  }
}

function updateFileSync(filePath, newContent) {
  try {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`OK update: ${filePath}`);
    return true;
  } catch (error) {
    console.error(`FAIL update: ${error.message}`);
    return false;
  }
}

function clearFileSync(filePath) {
  try {
    fs.writeFileSync(filePath, '', 'utf8');
    console.log(`OK clear: ${filePath}`);
    return true;
  } catch (error) {
    console.error(`FAIL clear: ${error.message}`);
    return false;
  }
}

function cleanFileSync(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/\d/g, '');
    content = content.toLowerCase();
    content = content.replace(/\s+/g, ' ').trim();
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`OK clean: ${filePath}`);
    return true;
  } catch (error) {
    console.error(`FAIL clean: ${error.message}`);
    return false;
  }
}

function copyFileSync(sourcePath, destPath) {
  try {
    fs.copyFileSync(sourcePath, destPath);
    console.log(`OK copy: ${sourcePath} → ${destPath}`);
    return true;
  } catch (error) {
    console.error(`FAIL copy: ${error.message}`);
    return false;
  }
}

function createFolderSync(folderPath) {
  try {
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
      console.log(`OK mkdir: ${folderPath}`);
      return true;
    } else {
      console.log(`EXISTS: ${folderPath}`);
      return false;
    }
  } catch (error) {
    console.error(`FAIL mkdir: ${error.message}`);
    return false;
  }
}

function deleteFolderSync(folderPath) {
  try {
    if (fs.existsSync(folderPath)) {
      fs.rmdirSync(folderPath, { recursive: true });
      console.log(`OK rmdir: ${folderPath}`);
      return true;
    } else {
      console.log(`NOT EXISTS: ${folderPath}`);
      return false;
    }
  } catch (error) {
    console.error(`FAIL rmdir: ${error.message}`);
    return false;
  }
}

function getAllFilesSync(rootPath = '.') {
  const result = [];
  
  function scanDir(currentPath) {
    const items = fs.readdirSync(currentPath);
    
    for (const item of items) {
      const fullPath = path.join(currentPath, item);
      const stat = fs.statSync(fullPath);
      
      if (['node_modules', '.git', '.vscode'].includes(item)) continue;
      if (item.startsWith('.env')) continue;
      
      if (stat.isFile()) {
        if (['.txt', '.json', '.rtf', '.js', '.html', '.css'].includes(path.extname(item))) {
          result.push(fullPath);
        }
      } else if (stat.isDirectory()) {
        scanDir(fullPath);
      }
    }
  }
  
  try {
    scanDir(rootPath);
    console.log(`Found files: ${result.length}`);
    return result;
  } catch (error) {
    console.error(`FAIL scan: ${error.message}`);
    return [];
  }
}

function cleanProjectSync() {
  try {
    const allFiles = getAllFilesSync();
    let deletedCount = 0;
    
    for (const file of allFiles) {
      fs.unlinkSync(file);
      deletedCount++;
    }
    
    const folders = fs.readdirSync('.');
    for (const folder of folders) {
      if (['node_modules', '.git', '.vscode'].includes(folder)) continue;
      if (folder.startsWith('.')) continue;
      
      const stat = fs.statSync(folder);
      if (stat.isDirectory()) {
        const filesInFolder = fs.readdirSync(folder);
        if (filesInFolder.length === 0) {
          fs.rmdirSync(folder);
        }
      }
    }
    
    console.log(`Cleaned files: ${deletedCount}`);
    return deletedCount;
  } catch (error) {
    console.error(`FAIL clean: ${error.message}`);
    return 0;
  }
}

function writeFileAsync(filePath, content, callback) {
  fs.writeFile(filePath, content, 'utf8', (err) => {
    if (err) {
      console.error(`ASYNC FAIL write: ${err.message}`);
      callback(err);
    } else {
      console.log(`ASYNC OK write: ${filePath}`);
      callback(null, true);
    }
  });
}

function readFileAsync(filePath, callback) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`ASYNC FAIL read: ${err.message}`);
      callback(err, null);
    } else {
      console.log(`ASYNC OK read: ${filePath}`);
      callback(null, data);
    }
  });
}

module.exports = {
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  cleanFileSync,
  copyFileSync,
  createFolderSync,
  deleteFolderSync,
  getAllFilesSync,
  cleanProjectSync,
  writeFileAsync,
  readFileAsync,
  version: '1.0.0',
  description: 'FS Module'
};