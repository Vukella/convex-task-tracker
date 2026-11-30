"use client";

import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInButton, SignOutButton, UserButton } from "@clerk/nextjs";
import { useConvexAuth } from "convex/react";

export default function Home() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const projects = useQuery(api.projects.list);

  if (isLoading) return <p className="p-8">Loading...</p>;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Task Tracker</h1>

      {!isAuthenticated ? (
        <SignInButton mode="modal">
          <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Sign In
          </button>
        </SignInButton>
      ) : (
        <>
          <p className="text-gray-600">Signed in ✓</p>
          <p className="text-sm text-gray-400">Projects in DB: {projects?.length ?? 0}</p>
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