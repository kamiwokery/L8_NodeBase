const os = require('os');
require('dotenv').config();

// Function 1: Show OS info
function getOSInfo() {
  console.log('=== OS INFORMATION ===');
  console.log('Platform:', os.platform());
  console.log('Architecture:', os.arch());
  console.log('OS Version:', os.version());
  console.log('Hostname:', os.hostname());
  console.log('Free memory:', Math.round(os.freemem() / 1024 / 1024 / 1024) + ' GB');
  console.log('Total memory:', Math.round(os.totalmem() / 1024 / 1024 / 1024) + ' GB');
  console.log('Home directory:', os.homedir());
  console.log('Uptime hours:', Math.round(os.uptime() / 3600));
  
  // Network
  console.log('IP Addresses:');
  const nets = os.networkInterfaces();
  for (const name in nets) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4') {
        console.log(' ', name, '=', net.address);
      }
    }
  }
}

// Function 2: Check if free memory > 4GB
function checkFreeMemory() {
  const freeGB = os.freemem() / 1024 / 1024 / 1024;
  console.log('Free memory GB:', freeGB.toFixed(2));
  
  if (freeGB > 4) {
    console.log('PASS: > 4 GB');
    return true;
  } else {
    console.log('FAIL: < 4 GB');
    return false;
  }
}

// Function 3: Check MODE from .env
function getOSInfoIfAllowed() {
  const mode = process.env.MODE || 'user';
  console.log('Current MODE:', mode);
  
  if (mode === 'admin') {
    console.log('Access GRANTED');
    getOSInfo();
    return true;
  } else {
    console.log('Access DENIED');
    return false;
  }
}

// Export
module.exports = {
  getOSInfo,
  checkFreeMemory,
  getOSInfoIfAllowed
};