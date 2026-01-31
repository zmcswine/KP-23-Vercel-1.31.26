import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId") || "unknown";

  const paymentsEnabled = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";

  if (!paymentsEnabled) {
    return NextResponse.json({
      ok: false,
      productId,
      message:
        "Payments are disabled (placeholder mode). Set NEXT_PUBLIC_PAYMENTS_ENABLED=true and add real Stripe keys to enable checkout."
    });
  }

  return NextResponse.json(
    { ok: false, productId, message: "Stripe checkout not configured yet." },
    { status: 501 }
  );
}
