import { NextRequest, NextResponse } from "next/server";
import { createServerClientWithResponse } from "../../../supabase";
import { z } from "zod";
import { AuthMode } from "@/src/app/enums";

const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, email, password } = body;

    if (action === "signup") {
      const validated = signUpSchema.parse({ email, password });
      const response = new NextResponse(null, { status: 201 });
      const supabase = await createServerClientWithResponse(request, response);

      const { data, error } = await supabase.auth.signUp({
        email: validated.email,
        password: validated.password,
      });

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      const finalResponse = NextResponse.json(
        { user: data.user, session: data.session },
        { status: 201 }
      );

      response.cookies.getAll().forEach((cookie) => {
        finalResponse.cookies.set(cookie.name, cookie.value, cookie);
      });

      return finalResponse;
    }

    if (action === AuthMode.SIGN_IN) {
      const validated = signInSchema.parse({ email, password });
      const response = new NextResponse(null, { status: 200 });
      const supabase = await createServerClientWithResponse(request, response);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: validated.email,
        password: validated.password,
      });

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 401 });
      }

      const finalResponse = NextResponse.json(
        { user: data.user, session: data.session },
        { status: 200 }
      );

      response.cookies.getAll().forEach((cookie) => {
        finalResponse.cookies.set(cookie.name, cookie.value, cookie);
      });

      return finalResponse;
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstIssue = error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Validation error" },
        { status: 400 }
      );
    }

    console.error("Auth error:", error);
    return NextResponse.json(
      { error: "Authentication failed" },
      { status: 500 }
    );
  }
}
