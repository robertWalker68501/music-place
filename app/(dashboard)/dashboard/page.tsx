import PageHeading from '@/components/shared/PageHeading';

const Dashboard = () => {
  return (
    <div className='flex flex-col gap-4'>
      <PageHeading
        title='Dashboard'
        description='A collection of the most used information.'
      />
    </div>
  );
};

export default Dashboard;
