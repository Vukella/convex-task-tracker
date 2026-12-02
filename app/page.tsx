import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SignInButton } from "@clerk/nextjs";

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Task Tracker</h1>
      <SignInButton mode="modal">
        <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
          Sign In
        </button>
      </SignInButton>
    </main>
  );
}