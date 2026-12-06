'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { updateUserAvatar } from '@/actions/user/update-user-avatar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FieldGroup, FieldSet } from '@/components/ui/field';
import { Spinner } from '@/components/ui/spinner';
import { toast } from '@/components/ui/toast';
import { uploadAvatarSchema } from '@/lib/schemas/user-schema';

import { FileUploadField } from '../form-fields/FileUploadField';

type UploadAvatarFormProps = {
  id: string;
  image?: string | null;
};

const UploadAvatarForm = ({ id, image }: UploadAvatarFormProps) => {
  const router = useRouter();

  const form = useForm<z.infer<typeof uploadAvatarSchema>>({
    resolver: zodResolver(uploadAvatarSchema),
    defaultValues: {
      image: [],
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit = async (data: z.infer<typeof uploadAvatarSchema>) => {
    const imageUrl = data.image[0]?.url;

    if (!imageUrl) {
      toast.add({
        type: 'error',
        title: 'Upload an avatar image.',
      });
      return;
    }

    const result = await updateUserAvatar({
      userId: id,
      imageUrl,
    });

    if (!result.success) {
      toast.add({
        type: 'error',
        title: result.error,
      });
      return;
    }

    toast.add({
      type: 'success',
      title: 'Avatar updated.',
    });
    form.reset({ image: [] });
    router.refresh();
  };

  return (
    <Card className='h-full'>
      <CardHeader>
        <CardTitle>Upload Avatar</CardTitle>
        <CardDescription>
          Choose an image. It uploads, then saves as your profile photo.
        </CardDescription>
      </CardHeader>
      <form
        id='upload-avatar-form'
        onSubmit={form.handleSubmit(onSubmit)}
        className='flex flex-1 flex-col gap-6'
      >
        <CardContent className='flex-1'>
          <FieldGroup>
            <FieldSet>
              <FieldGroup>
                {image ? (
                  <Avatar className='size-16'>
                    <AvatarImage
                      src={image}
                      alt='Current avatar'
                    />
                    <AvatarFallback>You</AvatarFallback>
                  </Avatar>
                ) : null}
                <FileUploadField
                  control={form.control}
                  name='image'
                  label='Avatar'
                  mode='image'
                  maxFiles={1}
                  disabled={isSubmitting}
                  description='JPG, PNG, or WebP up to 4MB.'
                  buttonText='Choose image'
                  emptyText='Drag an image here or choose an image'
                />
              </FieldGroup>
            </FieldSet>
          </FieldGroup>
        </CardContent>
        <CardFooter className='mt-auto'>
          <Button
            type='submit'
            form='upload-avatar-form'
            disabled={isSubmitting}
            className='w-full'
          >
            {isSubmitting ? <Spinner /> : 'Save avatar'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default UploadAvatarForm;
