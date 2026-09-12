import bcrypt from "bcryptjs";
import { SignJWT, VerifyJWT } from "jose";

const SECRET_KEY = new TextEncoder().encode(
    process.env.AUTH_SECRET || "Fallback-secret-key-for-development"
)

export async function hashPassword(password: string): Promise<string>
{
    return await bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean>
{
    return await bcrypt.compare(password, hashedPassword);
}

export async function generateToken(payload: object, expiresIn: string = "1h"): Promise<string> {
    const jwt = await new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256", typ: "JWT" })
        .setExpirationTime(expiresIn)
        .sign(SECRET_KEY);
    return jwt;
}

export async function verifyToken(token: string, expiresIn: string = "1h"): Promise<object | null> {
    try {
        const { payload } = await new VerifyJWT()
            .setAllowedAlgorithm("HS256")
            .setExpirationTime(expiresIn)
            .verify(token, SECRET_KEY);
        return payload;
    } catch (error) {
        console.error("Token verification failed:", error);
        return null;
    }
}


export async function verifyAuthHeader(req: Request) { 
    const authHeader = req.headers.get("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return null;
    }
    const token = authHeader.split(" ")[1];
    return verifyToken(token);
}
