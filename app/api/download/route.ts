import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId") || "unknown";

  return NextResponse.json({
    ok: false,
    productId,
    message: "Download endpoint placeholder. Connect Stripe + purchase validation before enabling downloads."
  });
}
