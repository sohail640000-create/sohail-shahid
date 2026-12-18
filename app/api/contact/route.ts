import { portfolio } from "@/data/portfolio";

type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

function isContactMessage(value: unknown): value is ContactMessage {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const body = value as Record<string, unknown>;
  return (
    typeof body.name === "string" &&
    typeof body.email === "string" &&
    typeof body.message === "string"
  );
}

function isValidMessage(message: ContactMessage): boolean {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return (
    message.name.trim().length > 0 &&
    message.name.length <= 100 &&
    emailPattern.test(message.email.trim()) &&
    message.email.length <= 254 &&
    message.message.trim().length > 0 &&
    message.message.length <= 5000
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ error: portfolio.contact.form.validationMessage }, { status: 400 });
    }
    throw error;
  }

  if (!isContactMessage(body) || !isValidMessage(body)) {
    return Response.json(
      { error: portfolio.contact.form.validationMessage },
      { status: 400 },
    );
  }

  // TODO: Send validated messages using Resend or Nodemailer.
  // Configure RESEND_API_KEY and CONTACT_TO_EMAIL in the deployment environment.
  return Response.json(
    { error: portfolio.contact.form.serviceUnavailableMessage },
    { status: 503 },
  );
}
