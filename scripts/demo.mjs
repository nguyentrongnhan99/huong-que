import { spawn, spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const envPath = resolve(root, '.env.local');
const defaults = {
  MYSQL_HOST: '127.0.0.1',
  MYSQL_PORT: '3307',
  MYSQL_USER: 'root',
  MYSQL_PASSWORD: 'huongque_demo_root_password',
  MYSQL_DATABASE: 'huong_que',
  AUTH_SECRET: randomBytes(32).toString('hex'),
  ADMIN_EMAILS: 'admin@huongque.local',
};

function readEnv() {
  if (!existsSync(envPath)) writeFileSync(envPath, '', 'utf8');
  const original = readFileSync(envPath, 'utf8');
  const values = new Map();
  for (const line of original.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match) values.set(match[1], match[2].replace(/^(['"])(.*)\1$/, '$2'));
  }
  let changed = false;
  for (const [key, value] of Object.entries(defaults)) {
    if (!values.get(key)) { values.set(key, value); changed = true; }
  }
  if (changed) {
    const seen = new Set();
    const lines = original.split(/\r?\n/).map(line => {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=/);
      if (!match || !values.has(match[1])) return line;
      if (seen.has(match[1])) return '';
      seen.add(match[1]);
      return `${match[1]}=${values.get(match[1])}`;
    });
    for (const key of values.keys()) if (!seen.has(key)) lines.push(`${key}=${values.get(key)}`);
    writeFileSync(envPath, `${lines.join('\n').trimEnd()}\n`, 'utf8');
  }
  return Object.fromEntries(values);
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8', stdio: 'inherit', ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} exited with code ${result.status ?? 'unknown'}`);
}

function ensureDependencies() {
  const required = ['next', 'mysql2', 'bcryptjs', 'jose'];
  if (required.every(name => existsSync(resolve(root, 'node_modules', name, 'package.json')))) return;
  console.log('Đang cài thư viện npm lần đầu…');
  run(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['install'], { shell: process.platform === 'win32' });
}

function startDockerDesktopIfNeeded() {
  const info = spawnSync('docker', ['info', '--format', '{{.ServerVersion}}'], { cwd: root, encoding: 'utf8', windowsHide: true });
  if (info.status === 0) return;
  const desktopPath = resolve(process.env.ProgramFiles || 'C:\\Program Files', 'Docker', 'Docker', 'Docker Desktop.exe');
  if (!existsSync(desktopPath)) throw new Error('Không tìm thấy Docker Desktop. Hãy cài Docker Desktop hoặc cài MySQL Server local rồi dùng npm run dev.');
  console.log('Đang khởi động Docker Desktop ở chế độ nền…');
  const app = spawn(desktopPath, [], { cwd: root, detached: true, stdio: 'ignore', windowsHide: true });
  app.unref();
}

async function waitForDocker(timeoutMs = 120_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    const result = spawnSync('docker', ['info', '--format', '{{.ServerVersion}}'], { cwd: root, encoding: 'utf8', windowsHide: true });
    if (result.status === 0) return;
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
  throw new Error('Docker chưa sẵn sàng. Nếu đây là lần chạy đầu, mở Docker Desktop, hoàn tất màn hình thiết lập nếu có, chờ trạng thái Running rồi chạy lại npm run demo.');
}

async function waitForMySql(config, timeoutMs = 120_000) {
  const { default: mysql } = await import('mysql2/promise');
  const started = Date.now();
  let lastError;
  while (Date.now() - started < timeoutMs) {
    let connection;
    try {
      connection = await mysql.createConnection({
        host: config.MYSQL_HOST, port: Number(config.MYSQL_PORT), user: config.MYSQL_USER,
        password: config.MYSQL_PASSWORD, charset: 'utf8mb4', connectTimeout: 2500, multipleStatements: true,
      });
      return connection;
    } catch (error) {
      lastError = error;
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  throw new Error(`MySQL chưa sẵn sàng tại ${config.MYSQL_HOST}:${config.MYSQL_PORT}. ${lastError?.message || ''}`);
}

async function setupDatabase(connection) {
  const schema = readFileSync(resolve(root, 'database', 'schema.sql'), 'utf8');
  const seed = readFileSync(resolve(root, 'database', 'seed.sql'), 'utf8');
  await connection.query(schema);
  await connection.query(seed);
}

async function main() {
  ensureDependencies();
  const config = readEnv();
  console.log('Hương Quê Demo · chuẩn bị MySQL và dữ liệu mẫu…');
  startDockerDesktopIfNeeded();
  await waitForDocker();
  run('docker', ['compose', '--env-file', '.env.local', 'up', '-d', 'mysql']);
  const connection = await waitForMySql(config);
  try { await setupDatabase(connection); }
  finally { await connection.end(); }
  console.log('MySQL sẵn sàng. Đã kiểm tra schema và nạp dữ liệu mẫu.');
  if (process.argv.includes('--seed-only')) return;
  console.log('Đang chạy website tại http://localhost:3000 (nhấn Ctrl+C để dừng website).');
  const nextCli = resolve(root, 'node_modules', 'next', 'dist', 'bin', 'next');
  const server = spawn(process.execPath, [nextCli, 'dev'], { cwd: root, stdio: 'inherit', env: process.env, windowsHide: false });
  const stop = signal => server.kill(signal);
  process.once('SIGINT', () => stop('SIGINT'));
  process.once('SIGTERM', () => stop('SIGTERM'));
  server.once('exit', code => process.exit(code ?? 0));
}

main().catch(error => {
  console.error(`\nKhông thể khởi chạy demo: ${error.message}`);
  process.exit(1);
});
