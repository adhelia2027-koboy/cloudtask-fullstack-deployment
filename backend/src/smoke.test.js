const fs = require('fs');


const requiredFiles = ['src/server.js', 'src/db.js', 'package.json'];
for (const file of requiredFiles) {
 if (!fs.existsSync(file)) {
  console.error(`Missing required file: ${file}`);
  process.exit(1);
 }
}


const pkg = require('../package.json');
if (!pkg.scripts.start || !pkg.scripts.test) {
 console.error('package.json must contain start and test scripts');
 process.exit(1);
}
console.log('Backend smoke test passed');
