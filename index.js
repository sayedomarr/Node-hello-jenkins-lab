const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`Hello from Jenkins! Build #${process.env.BUILD_NUMBER || 'local'}`);
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

