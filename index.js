const express = require('express');
const app = express();
app.get('/', (req, res) => {
  res.send('<h1>My Secret Base is Online!</h1>');
});
app.listen(8080);