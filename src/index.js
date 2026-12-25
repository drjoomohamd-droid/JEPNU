
const SUPABASE_URL = "https://wvlasmqmwdekkbiwjtmc.supabase.co";
const SUPABASE_KEY = "sb_publishable_QbTEpTzDNK0W1Qw5IdnW_Q_u1CbY0Sn";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/ai") {
      if (request.method !== "POST") {
        return Response.json(
          { error: "Method not allowed" },
          { status: 405 }
        );
      }

      try {
        const authorization = request.headers.get("Authorization");

        if (!authorization?.startsWith("Bearer ")) {
          return Response.json(
            { error: "يجب تسجيل الدخول أولاً." },
            { status: 401 }
          );
        }

        const token = authorization.slice(7);

        const authResponse = await fetch(
          `${SUPABASE_URL}/auth/v1/user`,
          {
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (!authResponse.ok) {
          return Response.json(
            { error: "جلسة الدخول غير صالحة." },
            { status: 401 }
          );
        }

        const user = await authResponse.json();

        if (!user?.id) {
          return Response.json(
            { error: "تعذر التحقق من حساب الطالب." },
            { status: 401 }
          );
        }

        if (!env.AI) {
          return Response.json(
            { error: "خدمة الذكاء الاصطناعي غير مربوطة بعد." },
            { status: 503 }
          );
        }

        const body = await request.json();
        const question = String(body.question || "").trim();
        const subject = String(body.subject || "الصيدلة").trim();

        if (!question || question.length > 4000) {
          return Response.json(
            { error: "اكتب سؤالاً صحيحاً لا يتجاوز 4000 حرف." },
            { status: 400 }
          );
        }

        const result = await env.AI.run(
          "@cf/google/gemma-4-26b-a4b-it",
          {
            messages: [
              {
                role: "system",
                content:
                  "You are JEPNU, an educational assistant for pharmacy students. Explain accurately and clearly in Arabic unless the student requests another language. Organize explanations and distinguish established facts from uncertainty. Subject: " +
                  subject
              },
              {
                role: "user",
                content: question
              }
            ],
            max_tokens: 1200
          }
        );

        return Response.json({
          success: true,
          answer:
  result.response ||
  result.choices?.[0]?.message?.content ||
  result.result?.response ||
  JSON.stringify(result)
        });

      } catch (error) {
        return Response.json(
          { error: "حدث خطأ أثناء تشغيل المساعد: " + error.message },
          { status: 500 }
        );
      }
    }

    const response = await env.ASSETS.fetch(request);
const contentType = response.headers.get("content-type") || "";

if (
  contentType.includes("text/html") &&
  response.status === 200
) {
  let html = await response.text();

  if (!html.includes("/ai-dock.js")) {
    const script = '<script src="/ai-dock.js" defer></script>';

    if (/<\/body>/i.test(html)) {
      html = html.replace(/<\/body>/i, script + "</body>");
    } else {
      html += script;
    }
  }

  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.delete("etag");

  return new Response(html, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

return response;
  }
};
