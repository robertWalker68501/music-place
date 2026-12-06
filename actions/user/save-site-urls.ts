'use server';

import { refresh, revalidatePath } from 'next/cache';
import * as z from 'zod';

import { getSession } from '@/lib/auth/get-session';
import prisma from '@/lib/prisma';
import { saveSiteUrlsSchema } from '@/lib/schemas/user-schema';

function provided(value: string | undefined) {
  return value ? value : undefined;
}

export type SaveSiteUrlsResult =
  { success: true } | { success: false; error: string };

export async function saveSiteUrls(
  input: z.infer<typeof saveSiteUrlsSchema>
): Promise<SaveSiteUrlsResult> {
  const parsed = saveSiteUrlsSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Invalid profile links.',
    };
  }

  const session = await getSession();

  if (!session?.user) {
    return {
      success: false,
      error: 'You must be signed in to update your links.',
    };
  }

  if (session.user.id !== parsed.data.id) {
    return {
      success: false,
      error: 'You can only update your own links.',
    };
  }

  const data = {
    location: provided(parsed.data.location),
    spotifyUrl: provided(parsed.data.spotifyUrl),
    soundCloudUrl: provided(parsed.data.soundCloudUrl),
    websiteUrl: provided(parsed.data.websiteUrl),
    youtubeUrl: provided(parsed.data.youtubeUrl),
    instagramUrl: provided(parsed.data.instagramUrl),
    tiktokUrl: provided(parsed.data.tiktokUrl),
  };

  if (Object.values(data).every((value) => value === undefined)) {
    return {
      success: false,
      error: 'Fill in at least one field.',
    };
  }

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data,
    });
  } catch {
    return {
      success: false,
      error: 'Could not update your site links.',
    };
  }

  revalidatePath('/dashboard', 'layout');
  refresh();

  return { success: true };
}
