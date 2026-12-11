import mongoose from 'mongoose';

/**
 * Connects to MongoDB Atlas (database: thina_portfolio) using MONGODB_URI.
 */
export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim();
  const dbName = process.env.MONGODB_DB_NAME?.trim() || 'thina_portfolio';

  if (!uri) {
    console.warn(
      '[DB] MONGODB_URI is not set in backend/.env. Server started without database connection.'
    );
    return false;
  }

  try {
    await mongoose.connect(uri, {
      dbName,
      serverSelectionTimeoutMS: 8000,
    });
    console.log(
      `[DB] Connected to MongoDB database "${mongoose.connection.name}" (${mongoose.connection.host})`
    );
    return true;
  } catch (error) {
    console.error('[DB] MongoDB connection failed:', error.message);
    return false;
  }
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}
