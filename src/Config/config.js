const dotenv = require('dotenv')
dotenv.config();
const config = {
    PORT: process.env.PORT || 9000,
    MONGODB_URI: process.env.MONGODB_URI || "mongodb://localhost:27017/nextpioneer",
    JWT_SECRET: process.env.JWT_SECRET || "your_jwt_secret",
    JWT_EXPIRATION: process.env.JWT_EXPIRATION || "1h",
    CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:9000",
    API_BASE_URL: process.env.API_BASE_URL || "http://localhost:9000/api",
    FRONTEND_BASE_URL: process.env.FRONTEND_BASE_URL || "http://localhost:9000",

};



module.exports = config;