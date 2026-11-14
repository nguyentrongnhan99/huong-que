import type { Metadata } from 'next';
import { AdminDashboard } from '@/components/admin-dashboard';
export const metadata:Metadata={title:'Quản trị'};
export default function Admin(){return <AdminDashboard/>}
