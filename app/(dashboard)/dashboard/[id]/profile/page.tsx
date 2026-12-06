import SaveSiteUrlsForm from '@/components/profile/SaveSiteUrlsForm';
import UploadAvatarForm from '@/components/profile/UploadAvatarForm';
import PageHeading from '@/components/shared/PageHeading';
import { Spinner } from '@/components/ui/spinner';
import { requireAuth } from '@/lib/auth/require-auth';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

type ProfilePageProps = {
  params: Promise<{ id: string }>;
};

const ViewProfilePage = async ({ params }: ProfilePageProps) => {
  const { id } = await params;
  const session = await requireAuth();

  if (session.user.id !== id) {
    notFound();
  }

  const user = await prisma.user.findUnique({
    where: { id: id },
    select: {
      id: true,
      name: true,
      image: true,
      location: true,
      spotifyUrl: true,
      soundCloudUrl: true,
      websiteUrl: true,
      youtubeUrl: true,
      instagramUrl: true,
      tiktokUrl: true,
    },
  });

  if (!user) {
    notFound();
  }

  return (
    <div className='dash-page-wrapper'>
      <PageHeading
        title='Profile'
        description='Complete your profile and let others get to know you.'
      />

      <div className='grid gap-5 lg:grid-cols-2'>
        {/* Upload Avatar */}
        <UploadAvatarForm
          id={user.id}
          image={user.image}
        />
        <SaveSiteUrlsForm user={user} />
      </div>
    </div>
  );
};

const ProfilePage = ({ params }: ProfilePageProps) => {
  return (
    <Suspense
      fallback={
        <div>
          <Spinner />
        </div>
      }
    >
      <ViewProfilePage params={params} />
    </Suspense>
  );
};

export default ProfilePage;
