'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawn, execFileSync } = require('node:child_process');
const { server } = require('./server');

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.join(__dirname, 'data');
const PUBLIC_URL_FILE = path.join(DATA_DIR, 'public-url.txt');
const KEY_PATH = path.join(DATA_DIR, 'tunnel_key');

fs.mkdirSync(DATA_DIR, { recursive: true });
try {
  fs.unlinkSync(PUBLIC_URL_FILE);
} catch (_) {
  // Ignore
}

if (!fs.existsSync(KEY_PATH)) {
  try {
    execFileSync('ssh-keygen', ['-t', 'ed25519', '-N', '', '-f', KEY_PATH, '-q'], { windowsHide: true });
  } catch (err) {
    console.error('Could not generate ephemeral tunnel key:', err.message);
  }
}

const TUNNEL_TARGETS = [
  {
    name: 'localhost.run',
    args: [
      '-T',
      '-i', KEY_PATH,
      '-o', 'IdentitiesOnly=yes',
      '-o', 'StrictHostKeyChecking=no',
      '-o', 'UserKnownHostsFile=NUL',
      '-o', 'ServerAliveInterval=30',
      '-o', 'ExitOnForwardFailure=yes',
      '-R', `80:127.0.0.1:${PORT}`,
      'nokey@localhost.run'
    ],
    urlPattern: /https:\/\/[a-z0-9._-]+\.lhr\.life/i
  },
  {
    name: 'pinggy.io',
    args: [
      '-T',
      '-p', '443',
      '-i', KEY_PATH,
      '-o', 'IdentitiesOnly=yes',
      '-o', 'StrictHostKeyChecking=no',
      '-o', 'UserKnownHostsFile=NUL',
      '-o', 'ServerAliveInterval=30',
      '-R', `0:127.0.0.1:${PORT}`,
      'a.pinggy.io'
    ],
    urlPattern: /https:\/\/[a-z0-9._-]+\.pinggy\.link/i
  }
];

function startTunnel(targetIdx = 0) {
  const target = TUNNEL_TARGETS[targetIdx % TUNNEL_TARGETS.length];
  console.log(`Opening public HTTPS tunnel via ${target.name}...`);

  const proc = spawn('ssh', target.args, {
    stdio: ['pipe', 'pipe', 'pipe'],
    windowsHide: true
  });

  let announced = false;
  const connectWatchdog = setTimeout(() => {
    if (!announced) {
      console.log(`${target.name} timed out before URL assignment, trying next...`);
      proc.kill();
    }
  }, 12000);

  const inspectText = (chunk) => {
    const text = chunk.toString('utf8');
    const match = target.urlPattern.exec(text);
    if (match && !announced) {
      announced = true;
      clearTimeout(connectWatchdog);
      const publicUrl = match[0].trim();
      fs.writeFileSync(PUBLIC_URL_FILE, publicUrl, 'utf8');
      console.log(`PUBLIC_HTTPS_URL: ${publicUrl}`);
    }
  };

  proc.stdout.on('data', inspectText);
  proc.stderr.on('data', inspectText);

  proc.on('exit', () => {
    clearTimeout(connectWatchdog);
    const nextIdx = announced ? targetIdx : targetIdx + 1;
    setTimeout(() => startTunnel(nextIdx), announced ? 2500 : 500);
  });
}

server.listen(PORT, '0.0.0.0', () => {
  console.log(`LOCAL_URL: http://localhost:${PORT}`);
  startTunnel(0);
});
