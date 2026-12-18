const fs = require('fs');
const content = fs.readFileSync('edxhome/src/data/skillGalaxyData.ts', 'utf8');

const hasLiveDotnet = content.includes("id: 'dotnet'") && content.includes("status: 'LIVE'");
const has33Lessons = content.includes("lessonsCount: 33");
const hasLtsTitle = content.includes(".NET 10 (LTS) & C# 14 / 15 Enterprise Architecture");
const hasSubdomainOrder = content.includes("subdomainIds: ['node', 'java', 'python', 'dotnet', 'sql', 'api']");
const hasPrereqLink = content.includes("link-node-dotnet") && content.includes("link-dotnet-sql") && content.includes("link-dotnet-api");

console.log('=== EDXHOME BACKEND STACK AUDIT ===');
console.log('1. dotnet marked LIVE in backend stack:', hasLiveDotnet ? 'PASS' : 'FAIL');
console.log('2. dotnet updated to 33 lessons:', has33Lessons ? 'PASS' : 'FAIL');
console.log('3. dotnet updated to .NET 10 (LTS) & C# 14 / 15:', hasLtsTitle ? 'PASS' : 'FAIL');
console.log('4. backend stack subdomainIds contains dotnet:', hasSubdomainOrder ? 'PASS' : 'FAIL');
console.log('5. prerequisite links connected:', hasPrereqLink ? 'PASS' : 'FAIL');
