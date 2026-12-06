'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { signInUserSchema } from '@/lib/schemas/user-schema';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { toast } from '@/components/ui/toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FieldGroup, FieldSet } from '@/components/ui/field';
import { FormFieldControl } from '@/components/form-fields/FormFieldControl';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import SeparatorWithText from '@/components/shared/SeparatorWithText';
import { FcGoogle } from 'react-icons/fc';
import { IoLogoGithub } from 'react-icons/io5';
import { Spinner } from '@/components/ui/spinner';

const SignInUserForm = () => {
  const router = useRouter();

  const form = useForm<z.infer<typeof signInUserSchema>>({
    resolver: zodResolver(signInUserSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit = async (data: z.infer<typeof signInUserSchema>) => {
    const { email, password } = data;

    await authClient.signIn.email(
      {
        email,
        password,
      },
      {
        onSuccess: () => {
          toast.add({
            type: 'success',
            title: 'Signed in successfully.',
          });
          router.refresh();
          router.push('/dashboard');
        },
        onError: (cx) => {
          toast.add({
            type: 'error',
            title: `Failed to sign in: ${cx.error.message}`,
          });
        },
      }
    );
  };

  return (
    <Card className='mx-auto max-w-lg'>
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>All fields are required</CardDescription>
      </CardHeader>
      <form
        id='sign-in-user-form'
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <CardContent>
          <FieldGroup>
            <FieldSet>
              <FieldGroup>
                <FormFieldControl
                  control={form.control}
                  name='email'
                  label='Email'
                  type='email'
                  placeholder='john.doe@example.com'
                />
                <FormFieldControl
                  control={form.control}
                  name='password'
                  label='Password'
                  type='password'
                  placeholder='**********'
                />
                <div className='flex flex-col gap-4'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-4'>
                      <Button
                        type='submit'
                        form='sign-in-user-form'
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? <Spinner /> : 'Sign In'}
                      </Button>
                    </div>
                    <p className='text-muted-foreground text-sm'>
                      Don&apos;t have an account?{' '}
                      <Link
                        href='/sign-up'
                        className='hover:text-primary transition duration-300'
                      >
                        Sign Up
                      </Link>
                    </p>
                  </div>
                  <SeparatorWithText text='OR' />
                  <div className='flex flex-col gap-3'>
                    <Button
                      type='button'
                      variant='outline'
                    >
                      Sign in with Google <FcGoogle />
                    </Button>
                    <Button
                      type='button'
                      variant='outline'
                    >
                      Sign in with GitHub <IoLogoGithub />
                    </Button>
                  </div>
                </div>
              </FieldGroup>
            </FieldSet>
          </FieldGroup>
        </CardContent>
      </form>
    </Card>
  );
};

export default SignInUserForm;
