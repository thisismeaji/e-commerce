import { NextResponse } from "next/server";
import { z } from "zod";
import { getMongoDb } from "@/lib/mongodb";
import { paymentMethods, type PaymentMethod } from "@/lib/dashboard-dummy-data";

const checkoutItemSchema = z.object({
  id: z.string().trim().min(1),
  name: z.string().trim().min(1),
  category: z.string().trim().min(1),
  price: z.coerce.number().nonnegative(),
  quantity: z.coerce.number().int().positive(),
});

const paymentProofSchema = z.object({
  name: z.string().trim().min(1),
  size: z.number().max(2_000_000, "Bukti pembayaran maksimal 2MB."),
  type: z.string().trim().min(1),
  dataUrl: z.string().trim().min(1).optional(),
});

const checkoutSchema = z.object({
  firstName: z.string().trim().min(1, "Nama depan wajib diisi."),
  lastName: z.string().trim().min(1, "Nama belakang wajib diisi."),
  email: z.email("Email tidak valid.").trim().toLowerCase(),
  phone: z.string().trim().min(1, "Nomor telepon wajib diisi."),
  address: z.string().trim().min(1, "Alamat wajib diisi."),
  city: z.string().trim().min(1, "Kota wajib diisi."),
  postalCode: z.string().trim().min(1, "Kode pos wajib diisi."),
  paymentMethod: z.enum(["gopay", "dana", "bca"]),
  paymentProof: paymentProofSchema,
  items: z.array(checkoutItemSchema).min(1, "Keranjang masih kosong."),
  subtotal: z.coerce.number().nonnegative(),
  shipping: z.coerce.number().nonnegative(),
  tax: z.coerce.number().nonnegative(),
  totalAmount: z.coerce.number().nonnegative(),
});

function createOrderId() {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replaceAll("-", "");
  const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();

  return `ORD-${date}-${suffix}`;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message:
          parsed.error.issues[0]?.message ?? "Data checkout tidak valid.",
      },
      { status: 400 }
    );
  }

  const order = parsed.data;
  const paymentMethod = paymentMethods[order.paymentMethod as PaymentMethod];
  const now = new Date();
  const orderId = createOrderId();

  const db = await getMongoDb();
  await db.collection("orders").insertOne({
    id: orderId,
    customerId: "",
    productId: order.items[0]?.id ?? "",
    customerName: `${order.firstName} ${order.lastName}`,
    customerEmail: order.email,
    customerPhone: order.phone,
    productName:
      order.items.length === 1
        ? order.items[0].name
        : `${order.items[0].name} + ${order.items.length - 1} lainnya`,
    items: order.items,
    date: now.toISOString().slice(0, 10),
    paymentStatus: "Pending",
    orderStatus: "Processing",
    paymentMethod: order.paymentMethod,
    paymentMethodLabel: paymentMethod.label,
    paymentDestination: `${paymentMethod.label} ${paymentMethod.destination} a/n ${paymentMethod.accountName}`,
    paymentProof: order.paymentProof,
    shippingAddress: order.address,
    shippingCity: order.city,
    shippingPostalCode: order.postalCode,
    subtotal: order.subtotal,
    shipping: order.shipping,
    tax: order.tax,
    totalAmount: order.totalAmount,
    createdAt: now,
    updatedRecordAt: now,
  });

  return NextResponse.json(
    {
      id: orderId,
      message: "Pesanan berhasil dibuat.",
    },
    { status: 201 }
  );
}
