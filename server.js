const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const productRoutes = require('./routes/productRoutes');
app.use('/api', productRoutes);

mongoose.connect('mongodb://127.0.0.1:27017/productDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.listen(3000, () => {
    console.log("Server running on port 3000");
});