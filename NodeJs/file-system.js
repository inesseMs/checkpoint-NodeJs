const fs = require('fs');

// Create welcome.txt
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) throw err;
  console.log('welcome.txt created');
});

// Read hello.txt - assuming it exists or create it first
// For completeness, create hello.txt too if needed
fs.writeFile('hello.txt', 'Hello from hello.txt', (err) => {
  if (err) throw err;
  console.log('hello.txt created');
});

fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});