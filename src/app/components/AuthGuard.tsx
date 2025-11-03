"use client";

import { useState } from "react";
import { useUser, useSignOut } from "../hooks";
import { AuthForm } from "./AuthForm";
import { AuthMode } from "../enums";

// component
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { data: user, isLoading } = useUser();
  const [authMode, setAuthMode] = useState<AuthMode>(AuthMode.SIGN_IN);

  if (isLoading) {
    // return loading
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
        <div className="text-zinc-600 dark:text-zinc-400">Loading...</div>
      </div>
    );
  }

  if (!user) {
    // return auth form
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-black">
        <div className="w-full max-w-md space-y-4">
          <AuthForm mode={authMode} />
          <div className="text-center text-sm text-zinc-600 dark:text-zinc-400">
            {authMode === AuthMode.SIGN_IN ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  onClick={() => setAuthMode(AuthMode.SIGN_UP)}
                  className="font-medium text-zinc-900 underline dark:text-zinc-100"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setAuthMode(AuthMode.SIGN_IN)}
                  className="font-medium text-zinc-900 underline dark:text-zinc-100"
                >
                  Sign in
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // return children
  return <>{children}</>;
}

// component
export function UserMenu() {
  const { data: user } = useUser();
  const signOut = useSignOut();

  // return null if user is not authenticated
  if (!user) return null;

  // return user menu
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-zinc-600 dark:text-zinc-400">
        {user.email}
      </span>
      <button
        onClick={() => signOut.mutate()}
        disabled={signOut.isPending}
        className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:focus:ring-zinc-400"
      >
        {signOut.isPending ? "Signing out..." : "Sign Out"}
      </button>
    </div>
  );
}
