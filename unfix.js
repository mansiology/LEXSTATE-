const fs = require('fs');
const path = require('path');
const directory = './src';
function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.jsx') || file.endsWith('.js')) {
        results.push(file);
      }
    }
  });
  return results;
}
const files = walk(directory);
let count = 0;
files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('\\`')) {
    const newContent = content.replace(/\\`/g, '`');
    fs.writeFileSync(file, newContent);
    console.log(`Fixed ${file}`);
    count++;
  }
});
console.log(`Fixed ${count} files.`);