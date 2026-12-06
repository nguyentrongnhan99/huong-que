import { getPool } from '@/lib/mysql';

let checkoutLocks: Promise<unknown> | undefined;
let contactMessages: Promise<unknown> | undefined;

export function ensureCheckoutLocks() {
  checkoutLocks ??= getPool().query(`
    CREATE TABLE IF NOT EXISTS demo_checkout_locks (
      customer_key CHAR(64) PRIMARY KEY
    ) ENGINE=InnoDB
  `).catch(error => { checkoutLocks = undefined; throw error; });
  return checkoutLocks;
}

export function ensureContactMessages() {
  contactMessages ??= getPool().query(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      request_id CHAR(36) PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(254) NOT NULL,
      question VARCHAR(800) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `).catch(error => { contactMessages = undefined; throw error; });
  return contactMessages;
}
