import Link from 'next/link';
import { buttonVariants } from '../ui/button';

type PageHeadingProps = {
  title: string;
  description?: string;
  href?: string;
  label?: string;
  variant?:
    'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link';
};

const PageHeading = ({
  title,
  description,
  href,
  label,
  variant,
}: PageHeadingProps) => {
  return (
    <div className='border-border flex items-end justify-between border-b pb-3'>
      <div className='flex flex-col gap-1'>
        <h1 className='font-heading text-3xl'>{title}</h1>
        {description && <p className='text-muted-foreground'>{description}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className={buttonVariants({ variant: variant })}
        >
          {label}
        </Link>
      )}
    </div>
  );
};

export default PageHeading;
