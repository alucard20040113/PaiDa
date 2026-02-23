const { execSync } = require('child_process');
const path = require('path');

const gitPath = '"C:\\Program Files\\Git\\cmd\\git.exe"';
const repoPath = 'd:\\JAVA\\PaiDa-main';

try {
    console.log('Adding files...');
    execSync(`${gitPath} add .`, { cwd: repoPath, stdio: 'inherit' });
    
    console.log('Committing...');
    execSync(`${gitPath} commit -m "first commit"`, { cwd: repoPath, stdio: 'inherit' });
    
    console.log('Pushing to GitHub...');
    execSync(`${gitPath} push -u origin main`, { cwd: repoPath, stdio: 'inherit' });
    
    console.log('Done!');
} catch (error) {
    console.error('Error:', error.message);
}
