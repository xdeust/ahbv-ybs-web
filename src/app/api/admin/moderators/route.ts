import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { createAdminSupabase } from "@/lib/supabase/admin";

async function verifySuperAdmin() {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Oturum bulunamadı.", status: 401 as const };
  }

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile || !profile.is_super_admin) {
    return { error: "Bu işlem için Ana Yönetici yetkisi gerekiyor.", status: 403 as const };
  }

  return { user, profile };
}

export async function GET() {
  const auth = await verifySuperAdmin();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const adminSupabase = createAdminSupabase();
  const { data, error } = await adminSupabase
    .from("admin_profiles")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ moderators: data });
}

export async function POST(request: Request) {
  const auth = await verifySuperAdmin();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = await request.json();
  const {
    email,
    password,
    full_name,
    can_manage_banner = false,
    can_manage_alumni = false,
    can_manage_projects = false,
    can_manage_events = false,
    can_manage_magazine = false,
    can_manage_team = false,
    can_manage_settings = false,
    can_manage_feedback = false,
  } = body;

  if (!email || !password || !full_name) {
    return NextResponse.json(
      { error: "Ad soyad, e-posta ve şifre zorunludur." },
      { status: 400 }
    );
  }

  const adminSupabase = createAdminSupabase();

  // 1. Auth kullanıcısı oluştur
  const { data: createdUser, error: authErr } =
    await adminSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

  if (authErr || !createdUser.user) {
    return NextResponse.json(
      { error: authErr?.message || "Kullanıcı oluşturulamadı." },
      { status: 400 }
    );
  }

  // 2. admin_profiles tablosuna yetki tikleriyle kaydet
  const { data: profile, error: profErr } = await adminSupabase
    .from("admin_profiles")
    .insert({
      id: createdUser.user.id,
      email,
      full_name,
      is_super_admin: false,
      can_manage_banner,
      can_manage_alumni,
      can_manage_projects,
      can_manage_events,
      can_manage_magazine,
      can_manage_team,
      can_manage_settings,
      can_manage_feedback,
    })
    .select()
    .single();

  if (profErr) {
    await adminSupabase.auth.admin.deleteUser(createdUser.user.id);
    return NextResponse.json({ error: profErr.message }, { status: 500 });
  }

  return NextResponse.json({ moderator: profile }, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await verifySuperAdmin();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = await request.json();
  const { id, ...permissions } = body;

  if (!id) {
    return NextResponse.json({ error: "Moderatör ID gerekli." }, { status: 400 });
  }

  const allowedFields = {
    can_manage_banner: Boolean(permissions.can_manage_banner),
    can_manage_alumni: Boolean(permissions.can_manage_alumni),
    can_manage_projects: Boolean(permissions.can_manage_projects),
    can_manage_events: Boolean(permissions.can_manage_events),
    can_manage_magazine: Boolean(permissions.can_manage_magazine),
    can_manage_team: Boolean(permissions.can_manage_team),
    can_manage_settings: Boolean(permissions.can_manage_settings),
    can_manage_feedback: Boolean(permissions.can_manage_feedback),
  };

  const adminSupabase = createAdminSupabase();
  const { data, error } = await adminSupabase
    .from("admin_profiles")
    .update(allowedFields)
    .eq("id", id)
    .eq("is_super_admin", false)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ moderator: data });
}

export async function DELETE(request: Request) {
  const auth = await verifySuperAdmin();
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Moderatör ID gerekli." }, { status: 400 });
  }

  if (id === auth.user.id) {
    return NextResponse.json(
      { error: "Ana yönetici kendi hesabını silemez." },
      { status: 400 }
    );
  }

  const adminSupabase = createAdminSupabase();
  const { error } = await adminSupabase.auth.admin.deleteUser(id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
