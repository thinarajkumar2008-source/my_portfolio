import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/database.js';
import { Contact } from '../models/Contact.js';

dotenv.config();

async function runDatabaseTest() {
  const connected = await connectDatabase();
  if (!connected) {
    console.error('[TEST] Cannot run database test without a valid MONGODB_URI in backend/.env.');
    process.exit(1);
  }

  try {
    await Contact.syncIndexes();
    console.log('[TEST] Synced indexes on collection:', Contact.collection.name);

    const sample = await Contact.create({
      name: 'John',
      email: 'john@example.com',
      subject: 'Project Collaboration',
      message: 'I would like to discuss a project.',
    });
    console.log('[TEST] Inserted Contact document:', {
      id: sample._id.toString(),
      status: sample.status,
      submissionDate: sample.submissionDate,
      createdAt: sample.createdAt,
    });

    const retrieved = await Contact.findById(sample._id).lean();
    if (!retrieved) {
      throw new Error('Inserted document could not be retrieved.');
    }
    console.log('[TEST] Retrieved Contact document:', retrieved.name, retrieved.email);

    await Contact.findByIdAndDelete(sample._id);
    console.log('[TEST] Cleaned up test document successfully.');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('[TEST] Database test failed:', error.message);
    await mongoose.disconnect().catch(() => {});
    process.exit(1);
  }
}

runDatabaseTest();
