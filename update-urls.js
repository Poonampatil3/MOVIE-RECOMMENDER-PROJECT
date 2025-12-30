// Script to update localhost URLs to production URLs
// Run this after getting your Render URL

const fs = require('fs');
const path = require('path');

// CHANGE THIS to your Render URL after deployment
const RENDER_URL = 'https://YOUR-APP-NAME.onrender.com';

const files = [
    'script.js',
    'admin.html'
];

files.forEach(file => {
    const filePath = path.join(__dirname, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace all localhost URLs
    content = content.replace(/http:\/\/localhost:3000/g, RENDER_URL);
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Updated ${file}`);
});

console.log('\n🎉 All URLs updated to:', RENDER_URL);
console.log('📝 Now commit and push to GitHub:\n');
console.log('   git add .');
console.log('   git commit -m "Update URLs for production"');
console.log('   git push\n');
