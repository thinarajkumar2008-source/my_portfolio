import { spawn } from 'node:child_process';
import bcrypt from 'bcryptjs';

const testHash = await bcrypt.hash('ThinaAdmin#2026', 10);

const proc = spawn('node', ['src/server.js'], {
  env: {
    ...process.env,
    PORT: '5058',
    MONGODB_URI: '',
    ADMIN_EMAIL: 'admin@thina.dev',
    ADMIN_PASSWORD_HASH: testHash,
    JWT_SECRET: 'step8-test-jwt-secret',
  },
  stdio: ['ignore', 'pipe', 'pipe'],
});

let started = false;
const results = [];

proc.stdout.on('data', async (chunk) => {
  if (started || !chunk.toString().includes('listening')) return;
  started = true;

  try {
    const h = await fetch('http://127.0.0.1:5058/api/health');
    const hJson = await h.json();
    const validNoDb = await fetch('http://127.0.0.1:5058/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Project Inquiry',
        message: 'I would like to collaborate on a web project.',
      }),
    });
    results.push({
      test: 'MongoDB disconnected handling',
      pass: h.status === 200 && hJson.database === 'disconnected' && validNoDb.status === 503,
    });

    const badEmail = await fetch('http://127.0.0.1:5058/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'John Doe',
        email: 'not-an-email',
        subject: 'Hello',
        message: 'Valid length message content.',
      }),
    });
    results.push({ test: 'Invalid email rejected', pass: badEmail.status === 400 });

    const emptyMsg = await fetch('http://127.0.0.1:5058/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Hello',
        message: '   ',
      }),
    });
    results.push({ test: 'Empty message rejected', pass: emptyMsg.status === 400 });

    const tooLong = await fetch('http://127.0.0.1:5058/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Hello',
        message: 'a'.repeat(6000),
      }),
    });
    const overPayload = await fetch('http://127.0.0.1:5058/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Hello',
        message: 'a'.repeat(20000),
      }),
    });
    results.push({
      test: 'Max length & payload limit enforced',
      pass: tooLong.status === 400 && overPayload.status === 413,
    });

    await fetch('http://127.0.0.1:5058/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
    const sixth = await fetch('http://127.0.0.1:5058/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
    results.push({ test: 'Contact rate limiting', pass: sixth.status === 429 });

    const g = await fetch('http://127.0.0.1:5058/api/admin/messages');
    const p = await fetch('http://127.0.0.1:5058/api/admin/messages/123', { method: 'PATCH' });
    const d = await fetch('http://127.0.0.1:5058/api/admin/messages/123', { method: 'DELETE' });
    results.push({
      test: 'Unauthorized admin routes blocked',
      pass: g.status === 401 && p.status === 401 && d.status === 401,
    });

    const badLogin = await fetch('http://127.0.0.1:5058/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@thina.dev', password: 'wrong' }),
    });
    const goodLogin = await fetch('http://127.0.0.1:5058/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@thina.dev', password: 'ThinaAdmin#2026' }),
    });
    const loginData = await goodLogin.json();
    results.push({
      test: 'Admin JWT login',
      pass: badLogin.status === 401 && goodLogin.status === 200 && Boolean(loginData.token),
    });

    console.table(results);
    const allPassed = results.every((r) => r.pass);
    proc.kill();
    process.exit(allPassed ? 0 : 1);
  } catch (err) {
    console.error(err);
    proc.kill();
    process.exit(1);
  }
});

setTimeout(() => {
  proc.kill();
  process.exit(1);
}, 12000);
