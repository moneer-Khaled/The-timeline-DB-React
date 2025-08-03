const express = require("express");
const cors = require('cors');

const app = express();
require('./config/DB');
const route = require('./config/routes');

app.use(cors({
  origin: 'http://localhost:3000',  // React default port
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(route);

app.listen(2500, () => console.log("Server is running on port 2500"));
