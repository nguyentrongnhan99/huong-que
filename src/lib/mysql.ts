import mysql from 'mysql2/promise';
import type { Pool } from 'mysql2/promise';

declare global { var hqMysqlPool: Pool | undefined; }

export function getPool():Pool {
  if(globalThis.hqMysqlPool)return globalThis.hqMysqlPool;
  globalThis.hqMysqlPool=mysql.createPool({
    host:process.env.MYSQL_HOST||'127.0.0.1',
    port:Number(process.env.MYSQL_PORT||3306),
    user:process.env.MYSQL_USER||'root',
    password:process.env.MYSQL_PASSWORD||'',
    database:process.env.MYSQL_DATABASE||'huong_que',
    // TiDB Cloud Starter requires TLS for its public endpoint; keep local MySQL plain by default.
    ...(process.env.MYSQL_SSL==='true'?{ssl:{}}:{}),
    waitForConnections:true,
    connectionLimit:10,
    queueLimit:0,
    charset:'utf8mb4',
    timezone:'Z',
  });
  return globalThis.hqMysqlPool;
}
