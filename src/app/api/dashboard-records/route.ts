import { getServerSession } from "next-auth";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { getMongoDb } from "@/lib/mongodb";

const imageMetadataSchema = z.object({
  name: z.string(),
  size: z.number(),
  type: z.string(),
});

const imageSchema = imageMetadataSchema.optional();
const dataUrlSchema = z
  .string()
  .regex(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, "Image must be a data URL.");

const schemas = {
  product: z.object({
    image: imageSchema,
    galleryImages: z.array(imageMetadataSchema).optional(),
    imageUrl: dataUrlSchema.optional(),
    galleryImageUrls: z.array(dataUrlSchema).optional(),
    name: z.string().trim().min(1, "Product name is required."),
    slug: z.string().trim().min(1, "Slug is required."),
    category: z.string().trim().min(1, "Category is required."),
    price: z.coerce.number().nonnegative("Price must be zero or greater."),
    stock: z.coerce.number().int().nonnegative("Stock must be zero or greater."),
    status: z.enum(["Active", "Draft", "Out of Stock"]),
    description: z.string().trim().optional(),
    metaTitle: z.string().trim().optional(),
    metaDescription: z.string().trim().optional(),
  }),
  category: z.object({
    name: z.string().trim().min(1, "Category name is required."),
    slug: z.string().trim().min(1, "Slug is required."),
    productCount: z.coerce.number().int().nonnegative().default(0),
    status: z.enum(["Active", "Inactive"]).default("Active"),
    createdDate: z.string().trim().min(1, "Created date is required."),
    metaTitle: z.string().trim().optional(),
    metaDescription: z.string().trim().optional(),
    metaKeywords: z.string().trim().optional(),
  }),
  order: z.object({
    customer: z.string().trim().min(1, "Customer is required."),
    product: z.string().trim().min(1, "Product is required."),
    date: z.string().trim().min(1, "Date is required."),
    paymentStatus: z.enum(["Paid", "Pending", "Failed", "Refunded"]),
    orderStatus: z.enum(["Processing", "Delivered", "Completed", "Cancelled"]),
    totalAmount: z.coerce
      .number()
      .nonnegative("Total amount must be zero or greater."),
  }),
  user: z.object({
    name: z.string().trim().min(1, "User name is required."),
    email: z.email("Email is invalid.").trim().toLowerCase(),
    role: z.enum(["Admin", "Staff", "Customer"]),
    status: z.enum(["Active", "Inactive", "Suspended"]),
    joinedDate: z.string().trim().min(1, "Joined date is required."),
    lastActivity: z.string().trim().optional(),
  }),
  customer: z.object({
    name: z.string().trim().min(1, "Customer name is required."),
    email: z.email("Email is invalid.").trim().toLowerCase(),
    phone: z.string().trim().min(1, "Phone is required."),
    address: z.string().trim().min(1, "Address is required."),
    totalOrders: z.coerce
      .number()
      .int()
      .nonnegative("Total orders must be zero or greater."),
    totalSpent: z.coerce
      .number()
      .nonnegative("Total spent must be zero or greater."),
    status: z.enum(["Active", "Inactive"]),
    joinedDate: z.string().trim().min(1, "Joined date is required."),
  }),
  blog: z.object({
    thumbnail: z.string().trim().min(1, "Thumbnail is required."),
    title: z.string().trim().min(1, "Article title is required."),
    content: z.string().trim().min(1, "Article content is required."),
    category: z.string().trim().min(1, "Category is required."),
    author: z.string().trim().min(1, "Author is required."),
    views: z.coerce.number().int().nonnegative("Views must be zero or greater."),
    status: z.enum(["Published", "Draft", "Archived"]),
    createdAt: z.string().trim().min(1, "Created at is required."),
    updatedAt: z.string().trim().min(1, "Updated at is required."),
    seoTitle: z.string().trim().optional(),
    seoDescription: z.string().trim().optional(),
    seoKeywords: z.string().trim().optional(),
    seoSlug: z.string().trim().optional(),
  }),
};

const collectionNames = {
  product: "products",
  category: "categories",
  order: "orders",
  user: "dashboardUser",
  customer: "customers",
  blog: "blogs",
} as const;

const requestSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("product"), data: schemas.product }),
  z.object({ type: z.literal("category"), data: schemas.category }),
  z.object({ type: z.literal("order"), data: schemas.order }),
  z.object({ type: z.literal("user"), data: schemas.user }),
  z.object({ type: z.literal("customer"), data: schemas.customer }),
  z.object({ type: z.literal("blog"), data: schemas.blog }),
]);

function serializeDocument(document: Record<string, unknown>) {
  return {
    ...document,
    _id:
      document._id instanceof ObjectId
        ? document._id.toString()
        : String(document._id ?? ""),
  };
}

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const id = searchParams.get("id");

  if (!type || !(type in collectionNames)) {
    return NextResponse.json(
      { message: "Record type is not valid." },
      { status: 400 }
    );
  }

  if (!id || !ObjectId.isValid(id)) {
    return NextResponse.json(
      { message: "Record id is not valid." },
      { status: 400 }
    );
  }

  const db = await getMongoDb();
  const record = await db
    .collection(collectionNames[type as keyof typeof collectionNames])
    .findOne({ _id: new ObjectId(id) });

  if (!record) {
    return NextResponse.json(
      { message: "Record not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ record: serializeDocument(record) });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message:
          parsed.error.issues[0]?.message ?? "Submitted data is not valid.",
      },
      { status: 400 }
    );
  }

  const db = await getMongoDb();
  const now = new Date();
  const result = await db.collection(collectionNames[parsed.data.type]).insertOne({
    ...parsed.data.data,
    createdBy: session.user.id,
    createdRecordAt: now,
    updatedRecordAt: now,
  });

  return NextResponse.json(
    {
      id: result.insertedId.toString(),
      message: "Data saved successfully.",
    },
    { status: 201 }
  );
}

export async function PUT(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = requestSchema
    .and(z.object({ id: z.string().min(1, "Record id is required.") }))
    .safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message:
          parsed.error.issues[0]?.message ?? "Submitted data is not valid.",
      },
      { status: 400 }
    );
  }

  if (!ObjectId.isValid(parsed.data.id)) {
    return NextResponse.json(
      { message: "Record id is not valid." },
      { status: 400 }
    );
  }

  const db = await getMongoDb();
  const result = await db
    .collection(collectionNames[parsed.data.type])
    .updateOne(
      { _id: new ObjectId(parsed.data.id) },
      {
        $set: {
          ...parsed.data.data,
          updatedRecordAt: new Date(),
        },
      }
    );

  if (!result.matchedCount) {
    return NextResponse.json(
      { message: "Record not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ message: "Data updated successfully." });
}

export async function DELETE(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const id = searchParams.get("id");

  if (!type || !(type in collectionNames)) {
    return NextResponse.json(
      { message: "Record type is not valid." },
      { status: 400 }
    );
  }

  if (!id || !ObjectId.isValid(id)) {
    return NextResponse.json(
      { message: "Record id is not valid." },
      { status: 400 }
    );
  }

  const db = await getMongoDb();
  const result = await db
    .collection(collectionNames[type as keyof typeof collectionNames])
    .deleteOne({ _id: new ObjectId(id) });

  if (!result.deletedCount) {
    return NextResponse.json(
      { message: "Record not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ message: "Data deleted successfully." });
}
