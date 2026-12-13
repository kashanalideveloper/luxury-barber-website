const { spawn } = require('child_process');

console.log('Starting Next.js application on port 3000...');
const nextProcess = spawn('npx', ['next', 'dev', '-p', '3000'], {
  stdio: 'inherit',
  shell: true
});

nextProcess.on('close', (code) => {
  process.exit(code);
});
