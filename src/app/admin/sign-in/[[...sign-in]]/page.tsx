import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center py-24 relative z-20">
      <SignIn />
    </div>
  );
}
