'use server';

import { refresh, revalidatePath } from 'next/cache';
import * as z from 'zod';

import { getSession } from '@/lib/auth/get-session';
import prisma from '@/lib/prisma';
import { isUploadThingFileUrl } from '@/lib/schemas/user-schema';

const updateUserAvatarSchema = z.object({
  userId: z.string().min(1),
  imageUrl: z.url().refine(isUploadThingFileUrl, {
    error: 'Upload the image before saving.',
  }),
});

export type UpdateUserAvatarResult =
  { success: true } | { success: false; error: string };

export async function updateUserAvatar(
  input: z.infer<typeof updateUserAvatarSchema>
): Promise<UpdateUserAvatarResult> {
  const parsed = updateUserAvatarSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      error: 'Upload a valid avatar image before saving.',
    };
  }

  const session = await getSession();

  if (!session?.user) {
    return {
      success: false,
      error: 'You must be signed in to update your avatar.',
    };
  }

  if (session.user.id !== parsed.data.userId) {
    return {
      success: false,
      error: 'You can only update your own avatar.',
    };
  }

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: { image: parsed.data.imageUrl },
    });
  } catch {
    return {
      success: false,
      error: 'Could not update your avatar.',
    };
  }

  revalidatePath('/dashboard', 'layout');
  refresh();

  return { success: true };
}
