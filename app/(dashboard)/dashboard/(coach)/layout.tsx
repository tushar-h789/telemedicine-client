import ProtectedRoute from '@/src/components/ProtectedRoute';

export default function CoachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={['coach']}>
      {children}
    </ProtectedRoute>
  );
}