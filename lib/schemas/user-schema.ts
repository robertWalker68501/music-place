import * as z from 'zod';

export const createUserSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, 'Name must be at least 3 characters.')
      .max(30, 'Name must not exceed 30 characters.'),
    email: z.email('Enter a valid email address.'),
    password: z
      .string()
      .min(10, 'Password must be at least 10 characters.')
      .max(128, 'Password must not exceed 128 characters.'),
    confirmPassword: z.string(),
    callbackURL: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const signInUserSchema = z.object({
  email: z.email(),
  password: z.string(),
});

const IMAGE_FILE_TYPES = new Set([
  'avif',
  'bmp',
  'gif',
  'heic',
  'heif',
  'jpeg',
  'jpg',
  'png',
  'svg',
  'webp',
]);

export function isUploadThingFileUrl(value: string) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    const isUploadThingHost =
      host === 'utfs.io' || host === 'ufs.sh' || host.endsWith('.ufs.sh');

    return (
      url.protocol === 'https:' &&
      isUploadThingHost &&
      url.pathname.includes('/f/')
    );
  } catch {
    return false;
  }
}

function isImageFileType(value: string) {
  const type = value.toLowerCase();

  return type.startsWith('image/') || IMAGE_FILE_TYPES.has(type);
}

export const uploadedFileSchema = z.object({
  key: z.string().min(1),
  name: z.string().min(1),
  url: z.url().refine(isUploadThingFileUrl, {
    error: 'Upload the image before saving.',
  }),
  size: z.number().nonnegative(),
  type: z.string().refine(isImageFileType, {
    error: 'Avatar must be an image.',
  }),
});

export const uploadAvatarSchema = z.object({
  image: z.array(uploadedFileSchema).length(1, 'Upload one avatar image.'),
});

const httpUrl = z.httpUrl();

const optionalHttpUrl = z
  .string()
  .trim()
  .refine((value) => value.length === 0 || httpUrl.safeParse(value).success, {
    error: 'Enter a valid URL starting with http:// or https://.',
  })
  .optional();

export const saveSiteUrlsSchema = z.object({
  id: z.string().min(1),
  location: z.string().trim().optional(),
  spotifyUrl: optionalHttpUrl,
  soundCloudUrl: optionalHttpUrl,
  websiteUrl: optionalHttpUrl,
  youtubeUrl: optionalHttpUrl,
  instagramUrl: optionalHttpUrl,
  tiktokUrl: optionalHttpUrl,
});
