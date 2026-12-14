// import { AppHome } from '@/components/app/home/app-home';
// import { getCachedSession } from '@/lib/auth/cached';

import { GlobalLoading } from "@/components/ui/global-loading";

export default async function AppPage() {
  //   const session = await getCachedSession();
  return (
    <GlobalLoading theme="app" fullScreen />
    // <AppHome
    //   user={{
    //     name: session?.user?.name,
    //     email: session?.user?.email,
    //     image: session?.user?.image,
    //   }}
    // />
  );
}
