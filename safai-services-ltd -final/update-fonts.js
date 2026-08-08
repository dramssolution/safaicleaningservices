const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Replace very small fonts with text-sm
content = content.replace(/text-\[0\.6rem\]/g, 'text-xs');
content = content.replace(/text-\[0\.65rem\]/g, 'text-sm');
content = content.replace(/text-\[0\.7rem\]/g, 'text-sm');

// Replace text-xs with text-sm
// We need to be careful not to replace text-xs inside other classes if any, but Tailwind classes are usually space-separated.
content = content.replace(/\btext-xs\b/g, 'text-sm');

// Replace text-sm with text-base (except the ones we just changed, wait)
// Actually, if we do it in reverse:
// 1. text-sm -> text-base
// 2. text-xs -> text-sm
// 3. text-[0.6rem] -> text-sm
// 4. text-[0.65rem] -> text-sm
// 5. text-[0.7rem] -> text-sm

// Let's reload the content
content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/\btext-sm\b/g, 'text-base');
content = content.replace(/\btext-xs\b/g, 'text-sm');
content = content.replace(/text-\[0\.6rem\]/g, 'text-sm');
content = content.replace(/text-\[0\.65rem\]/g, 'text-sm');
content = content.replace(/text-\[0\.7rem\]/g, 'text-sm');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Font sizes updated in App.tsx');
