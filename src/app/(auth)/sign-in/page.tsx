import { WelcomePage } from '@/components/auth/welcome-page';

export const metadata = {
  title: "Bransion — Start Your Fashion Brand for ₦5,000",
  description:
    "Nigeria's first zero-inventory print-on-demand platform. Design it. Name it. Price it. Bransion prints, packages, and delivers across Nigeria. You keep 70% of every sale.",
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next, error } = await searchParams;
  return <WelcomePage next={next ?? '/dashboard'} error={error} />;
}