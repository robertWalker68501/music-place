import { NAV_LINKS } from '@/constants/nav-links';
import SiteLogo from '../shared/SiteLogo';
import NavLink from './NavLink';
import MobileNav from './MobileNav';
import { Suspense } from 'react';
import { Spinner } from '../ui/spinner';
import { getSession } from '@/lib/auth/get-session';
import UserMenu from '../shared/UserMenu';
import AuthButtons from '../auth/AuthButtons';

const ViewNavbar = async () => {
  const session = await getSession();

  return (
    <nav className='flex items-center justify-between'>
      {/* Site Logo */}
      <SiteLogo href='/' />

      {/* Desktop Nav */}
      <div className='hidden items-center gap-4 md:flex'>
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.id}
            href={link.href}
            label={link.label}
          />
        ))}
        {session ? <UserMenu /> : <AuthButtons />}
      </div>

      {/* Mobile Nav */}
      <div className='block md:hidden'>
        <MobileNav />
      </div>
    </nav>
  );
};

const Navbar = () => {
  return (
    <Suspense
      fallback={
        <div>
          <Spinner />
        </div>
      }
    >
      <ViewNavbar />
    </Suspense>
  );
};

export default Navbar;
