import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const cleanSlug = slug.replace(/\.pdf$/i, "");

  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("magazines")
    .select("pdf_url")
    .eq("slug", cleanSlug)
    .single();

  if (!data?.pdf_url) {
    return NextResponse.redirect(new URL("/dergi", request.url));
  }

  return NextResponse.redirect(data.pdf_url);
}
