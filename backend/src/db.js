const { PrismaClient } = require('@prisma/client');
const redis = require('redis');

// Initialize Prisma
const prisma = new PrismaClient();

// Initialize Redis
const redisClient = redis.createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => {
  console.log('Redis Client Error', err.message);
});

async function connectDatabases() {
  try {
    await prisma.$connect();
    console.log('PostgreSQL (Prisma) connected');
    
    await redisClient.connect();
    console.log('Redis connected');
  } catch (err) {
    console.error('Database connection error:', err.message);
  }
}

connectDatabases();

module.exports = { prisma, redisClient };
