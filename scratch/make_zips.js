const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('Packaging dist archives...');
try {
  execSync('powershell.exe -NoProfile -Command "$ProgressPreference = \'SilentlyContinue\'; Compress-Archive -Path C:\\Users\\susmi\\Downloads\\edxpro\\edxdotnet\\dist\\* -DestinationPath C:\\Users\\susmi\\Downloads\\edxpro\\edxdotnet-dist.zip -Force"', { stdio: 'inherit' });
  console.log('edxdotnet-dist.zip created successfully.');
  
  execSync('powershell.exe -NoProfile -Command "$ProgressPreference = \'SilentlyContinue\'; Compress-Archive -Path C:\\Users\\susmi\\Downloads\\edxpro\\edxhome\\dist\\* -DestinationPath C:\\Users\\susmi\\Downloads\\edxpro\\edxhome-dist.zip -Force"', { stdio: 'inherit' });
  console.log('edxhome-dist.zip created successfully.');
} catch (e) {
  console.error('Failed to create archives:', e.message);
}
