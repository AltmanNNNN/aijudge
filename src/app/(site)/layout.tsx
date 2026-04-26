import { auth } from '@/auth';
import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header/header';

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <div className="dark:bg-[#101828] flex flex-col flex-1">
      <Header isAuthenticated={Boolean(session?.user)} />
      <div className="isolate flex-1 flex flex-col">{children}</div>
      <Footer />
    </div>
  );
}
