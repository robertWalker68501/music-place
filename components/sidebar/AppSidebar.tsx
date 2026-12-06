import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from '@/components/ui/sidebar';
import SiteLogo from '../shared/SiteLogo';
import { ThemeToggle } from '../ui/theme-toggle';
import UserSidebarMenu from './UserSidebarMenu';

type AppSidebarProps = {
  user: {
    id: string;
    name: string;
    role: string;
    image?: string | null;
  };
};

const AppSidebar = async ({ user }: AppSidebarProps) => {
  return (
    <Sidebar>
      <SidebarHeader className='border-border mb-5 border-b py-4'>
        <SiteLogo href='/' />
      </SidebarHeader>
      <SidebarContent>
        {/* User Sidebar Menu */}
        <UserSidebarMenu user={user} />
        {/* Admin Sidebar Menu */}
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter className='border-border border-t py-4'>
        <div className='flex items-center justify-between'>
          <ThemeToggle />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
