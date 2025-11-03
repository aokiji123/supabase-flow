import { NextRequest, NextResponse } from "next/server";
import { createServerClientWithResponse } from "../../../supabase";

export async function POST(request: NextRequest) {
  try {
    const response = new NextResponse(null, { status: 200 });
    const supabase = await createServerClientWithResponse(request, response);
    const { error } = await supabase.auth.signOut();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const finalResponse = NextResponse.json({ success: true }, { status: 200 });

    response.cookies.getAll().forEach((cookie) => {
      finalResponse.cookies.set(cookie.name, cookie.value, cookie);
    });

    return finalResponse;
  } catch (error) {
    console.error("Sign out error:", error);
    return NextResponse.json({ error: "Failed to sign out" }, { status: 500 });
  }
}
