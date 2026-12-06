import Link from 'next/link';
import {
  LayoutDashboard,
  Palette,
  ListMusic,
  Users,
  Ticket,
  StickyNotes,
  SquareUser,
} from 'lucide-react';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '../ui/sidebar';

type UserSidebarMenuProps = {
  user: {
    id: string;
    name: string;
    role: string;
    image?: string | null;
  };
};

const UserSidebarMenu = async ({ user }: UserSidebarMenuProps) => {
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href='/dashboard' />}>
              <LayoutDashboard />
              Dashboard
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href='/dashboard/artists' />}>
              <Palette />
              Artists
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href='/dashboard/music' />}>
              <ListMusic />
              Music
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href='/dashboard/bands' />}>
              <Users />
              Bands
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href='/dashboard/events' />}>
              <Ticket />
              Events
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href='/dashboard/posts' />}>
              <StickyNotes />
              Posts
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href={`/dashboard/${user.id}/profile`} />}
            >
              <SquareUser />
              Profile
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

export default UserSidebarMenu;
