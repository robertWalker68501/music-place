'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { saveSiteUrls } from '@/actions/user/save-site-urls';
import { FormFieldControl } from '@/components/form-fields/FormFieldControl';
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
import { saveSiteUrlsSchema } from '@/lib/schemas/user-schema';

type SaveSiteUrlsFormProps = {
  user: {
    id: string;
    location?: string | null;
    spotifyUrl?: string | null;
    soundCloudUrl?: string | null;
    websiteUrl?: string | null;
    youtubeUrl?: string | null;
    instagramUrl?: string | null;
    tiktokUrl?: string | null;
  };
};

const SaveSiteUrlsForm = ({ user }: SaveSiteUrlsFormProps) => {
  const router = useRouter();

  const form = useForm<z.infer<typeof saveSiteUrlsSchema>>({
    resolver: zodResolver(saveSiteUrlsSchema),
    defaultValues: {
      id: user.id,
      location: user.location ?? '',
      spotifyUrl: user.spotifyUrl ?? '',
      soundCloudUrl: user.soundCloudUrl ?? '',
      websiteUrl: user.websiteUrl ?? '',
      youtubeUrl: user.youtubeUrl ?? '',
      instagramUrl: user.instagramUrl ?? '',
      tiktokUrl: user.tiktokUrl ?? '',
    },
  });

  const { isSubmitting } = form.formState;
  const values = form.watch();
  const filledInputClassName = 'bg-[#e8f0fe]! dark:bg-[#2a323f]!';
  const filledClass = (value?: string) =>
    value?.trim() ? filledInputClassName : undefined;

  const onSubmit = async (data: z.infer<typeof saveSiteUrlsSchema>) => {
    const hasValue = [
      data.location,
      data.spotifyUrl,
      data.soundCloudUrl,
      data.websiteUrl,
      data.youtubeUrl,
      data.instagramUrl,
      data.tiktokUrl,
    ].some((value) => value?.trim());

    if (!hasValue) {
      toast.add({
        type: 'error',
        title: 'Fill in at least one field.',
      });
      return;
    }

    try {
      const result = await saveSiteUrls(data);

      if (!result.success) {
        toast.add({
          type: 'error',
          title: result.error,
        });
        return;
      }

      toast.add({
        type: 'success',
        title: 'Site URLs updated.',
      });
      form.reset(data);
      router.refresh();
    } catch {
      toast.add({
        type: 'error',
        title: 'Could not update your site links.',
      });
    }
  };

  return (
    <Card className='h-full'>
      <CardHeader>
        <CardTitle>Share your links</CardTitle>
        <CardDescription>
          Add any links you want. You can save with just one field filled in.
        </CardDescription>
      </CardHeader>
      <form
        id='save-site-urls-form'
        onSubmit={form.handleSubmit(onSubmit)}
        className='flex flex-1 flex-col gap-6'
      >
        <CardContent className='flex-1'>
          <FieldGroup>
            <FieldSet>
              <FieldGroup>
                <div className='grid gap-5 lg:grid-cols-2'>
                  <FormFieldControl
                    control={form.control}
                    name='location'
                    label='Location'
                    type='text'
                    placeholder='San Jose, California.'
                    inputClassName={filledClass(values.location)}
                  />
                  <FormFieldControl
                    control={form.control}
                    name='spotifyUrl'
                    label='Spotify URL'
                    type='text'
                    inputMode='url'
                    placeholder='https://open.spotify.com/...'
                    inputClassName={filledClass(values.spotifyUrl)}
                  />
                  <FormFieldControl
                    control={form.control}
                    name='soundCloudUrl'
                    label='SoundCloud URL'
                    type='text'
                    inputMode='url'
                    placeholder='https://soundcloud.com/...'
                    inputClassName={filledClass(values.soundCloudUrl)}
                  />
                  <FormFieldControl
                    control={form.control}
                    name='websiteUrl'
                    label='Website URL'
                    type='text'
                    inputMode='url'
                    placeholder='https://yoursite.com/...'
                    inputClassName={filledClass(values.websiteUrl)}
                  />
                  <FormFieldControl
                    control={form.control}
                    name='youtubeUrl'
                    label='YouTube URL'
                    type='text'
                    inputMode='url'
                    placeholder='https://youtube.com/...'
                    inputClassName={filledClass(values.youtubeUrl)}
                  />
                  <FormFieldControl
                    control={form.control}
                    name='instagramUrl'
                    label='Instagram URL'
                    type='text'
                    inputMode='url'
                    placeholder='https://instagram.com/...'
                    inputClassName={filledClass(values.instagramUrl)}
                  />
                  <FormFieldControl
                    control={form.control}
                    name='tiktokUrl'
                    label='TikTok URL'
                    type='text'
                    inputMode='url'
                    placeholder='https://tiktok.com/...'
                    inputClassName={filledClass(values.tiktokUrl)}
                  />
                </div>
              </FieldGroup>
            </FieldSet>
          </FieldGroup>
        </CardContent>
        <CardFooter className='mt-auto justify-end'>
          <Button
            type='submit'
            form='save-site-urls-form'
            disabled={isSubmitting}
          >
            {isSubmitting ? <Spinner /> : 'Save URLs'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default SaveSiteUrlsForm;
