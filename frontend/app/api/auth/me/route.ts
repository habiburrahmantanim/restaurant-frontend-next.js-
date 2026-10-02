import { NextResponse } from "next/server";
import { verifyAuthHeader } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  const payload = await verifyAuthHeader(req);
  if (!payload?.userId) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "Missing or invalid token" } },
      { status: 401 }
    );
  }

  const user = await db.user.findUnique({
    where: { id: payload.userId },
    select: { id: true, name: true, email: true },
  });

  if (!user) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "User not found" } },
      { status: 401 }
    );
  }

  return NextResponse.json({ user });
}