import { cookies } from 'next/headers';
import { SignJWT,jwtVerify } from 'jose';

export type SessionUser={id:number;email:string;name:string;isAdmin:boolean};
const COOKIE_NAME='hq_session';
function secret(){const value=process.env.AUTH_SECRET;if(!value||value.length<32)throw new Error('AUTH_SECRET cần có ít nhất 32 ký tự trong .env.local');return new TextEncoder().encode(value)}
export async function signSession(user:SessionUser){return new SignJWT(user).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('7d').sign(secret())}
export async function readSession():Promise<SessionUser|null>{try{const jar=await cookies();const token=jar.get(COOKIE_NAME)?.value;if(!token)return null;const {payload}=await jwtVerify(token,secret());if(typeof payload.id!=='number'||typeof payload.email!=='string')return null;return {id:payload.id,email:payload.email,name:typeof payload.name==='string'?payload.name:'',isAdmin:payload.isAdmin===true}}catch{return null}}
export function setSessionCookie(response:Response,token:string){const secure=process.env.NODE_ENV==='production';response.headers.append('Set-Cookie',`${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60*60*24*7}${secure?'; Secure':''}`)}
export function clearSessionCookie(response:Response){response.headers.append('Set-Cookie',`${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${process.env.NODE_ENV==='production'?'; Secure':''}`)}
export function isAdminEmail(email:string){return (process.env.ADMIN_EMAILS||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean).includes(email.toLowerCase())}
