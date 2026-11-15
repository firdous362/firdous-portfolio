// POST /api/contact
// Abhi ye sirf validate karke terminal mein log karta hai.
// Real email bhejne ke liye yahan Resend / Nodemailer lagana hai (README mein steps hain).
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim();
  const message = String(body?.message ?? "").trim();

  if (!name || !email || !message) {
    return Response.json({ error: "Please fill in every field." }, { status: 400 });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (message.length > 2000) {
    return Response.json({ error: "Message is too long (2000 characters max)." }, { status: 400 });
  }

  console.log("New contact message:", { name, email, message });

  return Response.json({ ok: true });
}
