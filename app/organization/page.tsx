import CreateOrganizationButton from '@/app/organization/_components/CreateOrganizationButton';
import OrganizationTabs from '@/app/organization/_components/OrganizationTabs';
import SelectOrganization from '@/app/organization/_components/SelectOrganization';
import { ArrowLeftIcon } from 'lucide-react';
import Link from 'next/link';

const OrganizationPage = () => {
  return (
    <main className="my-6 px-4 max-w-4xl mx-auto">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2">
          <ArrowLeftIcon className="size-4" />
          Back to Home
        </Link>
      </div>
      <div className="mb-8 flex items-center gap-2">
        <SelectOrganization />
        <CreateOrganizationButton />
      </div>

      <OrganizationTabs />
    </main>
  );
};

export default OrganizationPage;
