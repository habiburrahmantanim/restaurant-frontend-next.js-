import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { loginSchema } from "@/lib/validation";
import { verifyPassword, createToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = loginSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "Invalid input",
            fields: validated.error.flatten().fieldErrors,
          },
        },
        { status: 400 },
      );
    }

    const { email, password } = validated.data;
    const user = await db.user.findUnique({ where: { email } });

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return NextResponse.json(
        {
          error: { code: "UNAUTHORIZED", message: "Invalid email or password" },
        },
        { status: 401 },
      );
    }

    // Generate pure JWT token
    const token = await createToken({ userId: user.id, email: user.email });

    // Return user object and token in response body
    return NextResponse.json({
      accessToken: token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch {
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Something went wrong" } },
      { status: 500 },
    );
  }
}
