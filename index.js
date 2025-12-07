const express = require('express');
const { resolve } = require('path');
const mongoose = require('mongoose');
require("dotenv").config();

const app = express();
const port = 3010;
const MONGO_URI = process.env.MONGO_URI 

app.use(express.static('static'));

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Error connecting to MongoDB:', err))

app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
