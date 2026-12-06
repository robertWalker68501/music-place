import AppSidebar from '@/components/sidebar/AppSidebar';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Spinner } from '@/components/ui/spinner';
import { requireAuth } from '@/lib/auth/require-auth';
import { ReactNode, Suspense } from 'react';

const ViewDashboardLayout = async ({ children }: { children: ReactNode }) => {
  const session = await requireAuth();
  const user = session.user;

  return (
    <SidebarProvider>
      <AppSidebar user={user} />
      <div className='w-full'>
        <div>
          <SidebarTrigger />
        </div>
        <div className='p-5'>{children}</div>
      </div>
    </SidebarProvider>
  );
};

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <Suspense
      fallback={
        <div>
          <Spinner />
        </div>
      }
    >
      <ViewDashboardLayout>{children}</ViewDashboardLayout>
    </Suspense>
  );
};

export default DashboardLayout;
