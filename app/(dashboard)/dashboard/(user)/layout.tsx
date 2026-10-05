import ProtectedRoute from '@/src/components/ProtectedRoute';

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['user']}>
      {children}
    </ProtectedRoute>
  );
}