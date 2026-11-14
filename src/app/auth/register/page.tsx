import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth-form';
export const metadata:Metadata={title:'Đăng ký'};
export default function Register(){return <AuthForm mode="register"/>}
