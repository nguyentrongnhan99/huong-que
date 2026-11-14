import { products,scents } from '@/lib/data';
import { getPool } from '@/lib/mysql';
import type { Product,ScentStory } from '@/lib/data';
import { connection } from 'next/server';

type ProductRow={slug:string;name:string;scent:string;region:string;occasion:string;price:number;sample_price:number|null;image:string;description:string;tag:string|null;sample:number|boolean};
export async function getProducts():Promise<Product[]>{await connection();try{const [rows]=await getPool().query('SELECT slug,name,scent,region,occasion,price,sample_price,image,description,tag,sample FROM products WHERE active=1 ORDER BY id');if(!Array.isArray(rows)||!rows.length)return products;return (rows as ProductRow[]).map(row=>({slug:row.slug,name:row.name,scent:row.scent,region:row.region,occasion:row.occasion,price:Number(row.price),samplePrice:row.sample_price===null?undefined:Number(row.sample_price),image:row.image,description:row.description,tag:row.tag||undefined,sample:Boolean(row.sample)}))}catch{return products}}

type ScentRow={name:string;title:string;story:string;image:string};
export async function getScentStories():Promise<ScentStory[]>{await connection();try{const [rows]=await getPool().query('SELECT name,title,story,image FROM scent_stories ORDER BY id');if(!Array.isArray(rows)||!rows.length)return scents;return rows as ScentRow[]}catch{return scents}}
