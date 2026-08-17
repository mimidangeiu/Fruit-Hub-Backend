const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');

//express app
const app = express();

//connect to database
const dbURL = 'mongodb+srv://shinniu:test123@cluster0.uljucqr.mongodb.net/fruit-hub?appName=Cluster0';
const dns = require('node:dns');
const { result } = require('lodash');
const { title } = require('node:process');

dns.setServers(['8.8.8.8', '1.1.1.1']);
mongoose.connect(dbURL)
    .then((result) => {
        console.log('connect to db');

        //listen for request
        app.listen(3001);
    })    
    .catch((err) => console.log(err));

//register view engine
app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use(express.urlencoded({extended: true}));

app.use(morgan('dev'));

app.use('/products', productRoutes);

