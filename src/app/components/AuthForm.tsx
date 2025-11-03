"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSignIn, useSignUp } from "../hooks";
import { AuthFormProps } from "../interfaces";
import { AuthMode } from "../enums";

// schema
const authSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// type
type AuthFormData = z.infer<typeof authSchema>;

// component
export function AuthForm({ mode, onSuccess }: Readonly<AuthFormProps>) {
  const signIn = useSignIn();
  const signUp = useSignUp();
  const mutation = mode === AuthMode.SIGN_IN ? signIn : signUp;
  const [showSignupSuccess, setShowSignupSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  function onSubmit(data: AuthFormData) {
    mutation.mutate(data, {
      onSuccess: (response) => {
        if (mode === AuthMode.SIGN_UP) {
          setShowSignupSuccess(true);
          reset();

          setTimeout(() => {
            setShowSignupSuccess(false);
          }, 5000);

          if (response.session && response.user) {
            onSuccess?.();
          }
        } else {
          onSuccess?.();
        }
      },
    });
  }

  // return
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-4 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
    >
      <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        {mode === AuthMode.SIGN_IN ? "Sign In" : "Sign Up"}
      </h2>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-zinc-600 dark:focus:ring-zinc-600"
          placeholder="Enter your email"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          {...register("password")}
          className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-zinc-600 dark:focus:ring-zinc-600"
          placeholder="Enter your password"
        />
        {errors.password && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.password.message}
          </p>
        )}
      </div>

      {showSignupSuccess && (
        <div className="rounded-md border border-blue-300 bg-blue-50 p-3 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
          Please check your email and confirm your sign up. The confirmation
          link has been sent to your email address.
        </div>
      )}

      {mutation.isError && (
        <div className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
          {mutation.error instanceof Error
            ? mutation.error.message
            : `Failed to ${mode}. Please try again.`}
        </div>
      )}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus:ring-zinc-400"
      >
        {mutation.isPending
          ? mode === AuthMode.SIGN_IN
            ? "Signing in..."
            : "Signing up..."
          : mode === AuthMode.SIGN_IN
          ? "Sign In"
          : "Sign Up"}
      </button>
    </form>
  );
}
