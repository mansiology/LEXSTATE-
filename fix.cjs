const fs = require('fs');
const path = require('path');
function walk(dir) {
  fs.readdirSync(dir).forEach(f => {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) {
      walk(p);
    } else if (p.endsWith('.jsx')) {
      let content = fs.readFileSync(p, 'utf8');
       if (content.includes('\\`')) {
        content = content.replaceAll('\\`', '\`');
        fs.writeFileSync(p, content);
      }
    }
  });
}
walk('./src');
