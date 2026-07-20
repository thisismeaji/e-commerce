import { hash } from "bcrypt";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getMongoDb } from "@/lib/mongodb";

const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Nama minimal 2 karakter."),
    email: z.email("Email tidak valid.").trim().toLowerCase(),
    password: z
      .string()
      .min(8, "Password minimal 8 karakter.")
      .regex(/[A-Za-z]/, "Password harus memiliki huruf.")
      .regex(/[0-9]/, "Password harus memiliki angka."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Konfirmasi password tidak sama.",
    path: ["confirmPassword"],
  });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: parsed.error.issues[0]?.message ?? "Data register tidak valid.",
      },
      { status: 400 }
    );
  }

  const { name, email, password } = parsed.data;
  const db = await getMongoDb();
  const users = db.collection("users");
  const existingUser = await users.findOne({ email }, { projection: { _id: 1 } });

  if (existingUser) {
    return NextResponse.json(
      { message: "Email sudah terdaftar." },
      { status: 409 }
    );
  }

  const hashedPassword = await hash(password, 12);
  const now = new Date();

  await users.insertOne({
    name,
    email,
    password: hashedPassword,
    emailVerified: null,
    image: null,
    createdAt: now,
    updatedAt: now,
  });

  return NextResponse.json(
    { message: "Akun berhasil dibuat." },
    { status: 201 }
  );
}
