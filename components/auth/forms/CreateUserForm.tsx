'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { createUserSchema } from '@/lib/schemas/user-schema';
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

const CreateUserForm = () => {
  const router = useRouter();

  const form = useForm<z.infer<typeof createUserSchema>>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      callbackURL: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit = async (data: z.infer<typeof createUserSchema>) => {
    const { name, email, password } = data;

    await authClient.signUp.email(
      {
        name,
        email,
        password,
        callbackURL: '/sign-in',
      },
      {
        onSuccess: () => {
          toast.add({
            type: 'success',
            title: 'Account created successfully.',
            description: 'Check your email to verify your account.',
          });
          router.push('/verify-email');
        },
        onError: (cx) => {
          toast.add({
            type: 'error',
            title: `Failed to create account: ${cx.error.message}`,
          });
        },
      }
    );
  };

  return (
    <Card className='mx-auto max-w-lg'>
      <CardHeader>
        <CardTitle>Create Account</CardTitle>
        <CardDescription>All fields are required</CardDescription>
      </CardHeader>
      <form
        id='create-user-form'
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <CardContent>
          <FieldGroup>
            <FieldSet>
              <FieldGroup>
                <FormFieldControl
                  control={form.control}
                  name='name'
                  label='Full Name'
                  type='text'
                  placeholder='John Doe'
                />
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
                <FormFieldControl
                  control={form.control}
                  name='confirmPassword'
                  label='Confirm Password'
                  type='password'
                  placeholder='**********'
                />
                <div className='flex flex-col gap-4'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-4'>
                      <Button
                        type='button'
                        variant='outline'
                        disabled={isSubmitting}
                        onClick={() => form.reset()}
                      >
                        Reset
                      </Button>
                      <Button
                        type='submit'
                        form='create-user-form'
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? <Spinner /> : 'Sign Up'}
                      </Button>
                    </div>
                    <p className='text-muted-foreground text-sm'>
                      Already have an account?{' '}
                      <Link
                        href='/sign-in'
                        className='hover:text-primary transition duration-300'
                      >
                        Sign In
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

export default CreateUserForm;
