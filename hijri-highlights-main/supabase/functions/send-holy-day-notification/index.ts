import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface HolyDay {
  day: number;
  title: string;
  titleUrdu: string;
  description?: string;
  monthName: string;
  monthId: number;
}

// All holy days from the calendar data
const holyDays: HolyDay[] = [
  { day: 1, title: "Islamic New Year", titleUrdu: "اسلامی نیا سال", monthName: "Muharram", monthId: 1 },
  { day: 9, title: "Tasu'a", titleUrdu: "تاسوعا", monthName: "Muharram", monthId: 1 },
  { day: 10, title: "Ashura", titleUrdu: "عاشوراء", monthName: "Muharram", monthId: 1 },
  { day: 15, title: "Shab-e-Barat", titleUrdu: "شب برات", monthName: "Sha'ban", monthId: 8 },
  { day: 1, title: "Start of Ramadan", titleUrdu: "رمضان کا آغاز", monthName: "Ramadan", monthId: 9 },
  { day: 17, title: "Battle of Badr", titleUrdu: "غزوہ بدر", monthName: "Ramadan", monthId: 9 },
  { day: 27, title: "Laylat al-Qadr", titleUrdu: "شبِ قدر", monthName: "Ramadan", monthId: 9 },
  { day: 1, title: "Eid al-Fitr", titleUrdu: "عید الفطر", monthName: "Shawwal", monthId: 10 },
  { day: 8, title: "Day of Tarwiyah", titleUrdu: "یوم الترویہ", monthName: "Dhul Hijjah", monthId: 12 },
  { day: 9, title: "Day of Arafah", titleUrdu: "یوم عرفہ", monthName: "Dhul Hijjah", monthId: 12 },
  { day: 10, title: "Eid al-Adha", titleUrdu: "عید الاضحیٰ", monthName: "Dhul Hijjah", monthId: 12 },
];

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { type } = await req.json();
    // type: "day-before" or "day-of"

    // Get all users with notifications enabled
    const { data: users, error: usersError } = await supabase
      .from("profiles")
      .select("email, display_name")
      .eq("notifications_enabled", true)
      .not("email", "is", null);

    if (usersError) throw usersError;
    if (!users || users.length === 0) {
      return new Response(JSON.stringify({ message: "No users to notify" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // In a production app, you'd calculate the current Hijri date
    // and match it against holy days. For now, we accept the holy day info in the request.
    const { holyDay } = await req.json().catch(() => ({}));

    const subject =
      type === "day-before"
        ? `🌙 Tomorrow: ${holyDay?.title || "A Blessed Day"} — Barakah Calendar`
        : `🌙 Today: ${holyDay?.title || "A Blessed Day"} — Barakah Calendar`;

    const siteUrl = Deno.env.get("SITE_URL") || "https://barakah-calendar.lovable.app";

    const emailHtml = `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #1a1f2e; color: #e8dcc8; padding: 32px; border-radius: 12px;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #d4a843; font-size: 24px; margin: 0;">🌙 Barakah Calendar</h1>
          <p style="color: #7a7f8e; font-size: 14px;">Track Blessed Days in Islam</p>
        </div>
        <div style="background: #252a3a; border: 1px solid #3a3f4e; border-radius: 8px; padding: 24px; margin-bottom: 24px;">
          <p style="color: #7a7f8e; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin: 0 0 8px;">
            ${type === "day-before" ? "Tomorrow" : "Today"} — ${holyDay?.monthName || ""}
          </p>
          <h2 style="color: #e8dcc8; font-size: 22px; margin: 0 0 4px;">${holyDay?.title || "A Blessed Day"}</h2>
          <p style="color: #d4a843; font-size: 18px; direction: rtl; margin: 0 0 12px;">${holyDay?.titleUrdu || ""}</p>
          ${holyDay?.description ? `<p style="color: #b0b5c0; font-size: 14px; margin: 0;">${holyDay.description}</p>` : ""}
        </div>
        <div style="text-align: center;">
          <a href="${siteUrl}/?month=${holyDay?.monthId || 1}&day=${holyDay?.day || 1}" 
             style="display: inline-block; background: #3d8b6e; color: #f0ebe0; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: 600;">
            View References &amp; Details →
          </a>
        </div>
        <p style="color: #555; text-align: center; font-size: 12px; margin-top: 24px;">
          You're receiving this because you enabled notifications on Barakah Calendar.
        </p>
      </div>
    `;

    // Log the notification attempt (in production, integrate with an email service)
    console.log(`Would send "${subject}" to ${users.length} users`);

    return new Response(
      JSON.stringify({
        success: true,
        message: `Notification prepared for ${users.length} users`,
        subject,
        recipientCount: users.length,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
