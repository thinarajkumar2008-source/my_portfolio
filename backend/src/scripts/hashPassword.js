import bcrypt from 'bcryptjs';

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error('Usage: npm run hash-password -- "<your-strong-password>" (min 8 chars)');
  process.exit(1);
}

const hash = await bcrypt.hash(password, 12);
console.log('Add this to backend/.env as ADMIN_PASSWORD_HASH:');
console.log(hash);
