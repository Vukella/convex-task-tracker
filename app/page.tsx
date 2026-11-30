import { auth } from "@clerk/nextjs/server";
import { SignInButton, SignOutButton, UserButton } from "@clerk/nextjs";

export default async function Home() {
  const { userId } = await auth();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Task Tracker</h1>

      {!userId ? (
        <SignInButton mode="modal">
          <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Sign In
          </button>
        </SignInButton>
      ) : (
        <>
          <p className="text-gray-600">You are signed in!</p>
          <UserButton />
          <SignOutButton>
            <button className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600">
              Sign Out
            </button>
          </SignOutButton>
        </>
      )}
    </main>
  );
}