
const mongoose = require("mongoose");
const express= require('express')
require('dotenv').config();

const connectDb = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Mongodb connected sucessfully')
    } catch (error) {
        console.error('Mongodb error :',error);
        process.exit(1);
        
    }
}

module.exports = connectDb;