// config/db.js - MongoDB Atlas connection for auth-service
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: process.env.MONGO_DB_NAME || 'efine_sl_db'
    });
    console.log(`[AUTH-SERVICE] MongoDB connected: ${conn.connection.host}`);
    console.log(`[AUTH-SERVICE] Active Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`[AUTH-SERVICE] MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
