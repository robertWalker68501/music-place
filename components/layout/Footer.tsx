import Link from 'next/link';

const Footer = () => {
  return (
    <footer className='border-border border-t py-4'>
      <div className='page-wrapper'>
        <p className='text-muted-foreground'>
          MusiciansPlace &copy; 2026 |{' '}
          <Link
            href='/'
            className='hover:text-primary transition duration-300'
          >
            Privacy Policy
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
