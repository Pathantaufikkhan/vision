import { redirect } from 'next/navigation';

export default function AdminPage() {
  // Redirect to the prescriptions page as it's the main admin feature for now
  redirect('/admin/prescriptions');
}
