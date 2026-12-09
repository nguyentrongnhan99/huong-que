import type { RowDataPacket } from 'mysql2/promise';
import { getProduct } from '@/lib/mien-huong';
import { getPool } from '@/lib/mysql';
import type { CartItem } from '@/lib/cart';

let setup: Promise<unknown[]> | undefined;

export function ensureOrderFeedbackTables() {
  setup ??= Promise.all([
    getPool().query(`CREATE TABLE IF NOT EXISTS verified_product_reviews (
      order_id BIGINT UNSIGNED NOT NULL,
      product_slug VARCHAR(120) NOT NULL,
      rating TINYINT UNSIGNED NOT NULL,
      comment VARCHAR(600) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (order_id, product_slug),
      INDEX idx_verified_reviews_product (product_slug, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`),
    getPool().query(`CREATE TABLE IF NOT EXISTS order_notifications (
      order_code VARCHAR(48) NOT NULL PRIMARY KEY,
      read_at TIMESTAMP NULL DEFAULT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_notifications_unread (read_at, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`),
  ]).catch(error => { setup = undefined; throw error; });
  return setup;
}

export function reviewProducts(raw: unknown) {
  let items: unknown = raw;
  if (typeof raw === 'string') {
    try { items = JSON.parse(raw); } catch { return []; }
  }
  if (!Array.isArray(items)) return [];
  const slugs = new Set<string>();
  for (const item of items as CartItem[]) {
    if (item?.selection?.kind === 'signature') slugs.add(item.selection.slug);
  }
  return Array.from(slugs).flatMap(slug => {
    const product = getProduct(slug);
    return product ? [{ slug, name: product.name }] : [];
  });
}

export async function reviewOptions(orderId: number, rawItems: unknown) {
  const products = reviewProducts(rawItems);
  if (!products.length) return [];
  await ensureOrderFeedbackTables();
  const [reviews] = await getPool().execute<(RowDataPacket & { product_slug: string })[]>(
    'SELECT product_slug FROM verified_product_reviews WHERE order_id=?', [orderId],
  );
  const reviewed = new Set(reviews.map(review => review.product_slug));
  return products.map(product => ({ ...product, reviewed: reviewed.has(product.slug) }));
}
