import { Card, CardContent } from '@/components/ui/card';
import { MailIcon } from 'lucide-react';
import React from 'react';

const VerifyEmailPage = () => {
  return (
    <div className='w-full'>
      <Card className='mx-auto max-w-3xl'>
        <CardContent>
          <div className='flex flex-col items-center justify-center gap-2'>
            <h1 className='font-heading text-3xl'>
              Check your email to verify your account
            </h1>
            <p className='text-muted-foreground'>
              Check the email used at sign-up for a link to verify your account.
            </p>
            <MailIcon size={40} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VerifyEmailPage;
