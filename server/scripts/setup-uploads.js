/**
 * setup-uploads.js
 * Creates all required upload directories with correct structure.
 * Run once on fresh deployment: npm run setup
 */
const fs = require('fs');
const path = require('path');

const dirs = [
  path.join(process.cwd(), 'public'),
  path.join(process.cwd(), 'public', 'uploads'),
  path.join(process.cwd(), 'public', 'uploads', 'cv'),
  path.join(process.cwd(), 'public', 'uploads', 'images'),
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created: ${dir}`);
  } else {
    console.log(`✔  Already exists: ${dir}`);
  }
});

// Create .gitkeep so empty folders are tracked by git
const gitkeepPaths = [
  path.join(process.cwd(), 'public', 'uploads', 'cv', '.gitkeep'),
  path.join(process.cwd(), 'public', 'uploads', 'images', '.gitkeep'),
];

gitkeepPaths.forEach(p => {
  if (!fs.existsSync(p)) {
    fs.writeFileSync(p, '');
    console.log(`✅ Created .gitkeep: ${p}`);
  }
});

console.log('\n✅ Upload directories ready.');
