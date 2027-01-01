
import SignInForm from "./SignupForm";

type SignInPageProps = {
  searchParams: Promise<{
    callbackURL?: string;
  }>;
};

export default async function SignInPage({
  searchParams,
}: SignInPageProps) {
  const params = await searchParams;

  const callbackURL = params.callbackURL || "/auth/onboarding";

  return <SignInForm callbackURL={callbackURL} />;
}
