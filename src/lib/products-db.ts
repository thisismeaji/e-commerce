import { getMongoDb } from "@/lib/mongodb";
import { type Product } from "@/lib/dashboard-dummy-data";

type ProductDocument = {
  _id?: { toString(): string };
  id?: string;
  slug?: string;
  name?: string;
  category?: string;
  price?: number;
  stock?: number;
  status?: Product["status"];
  createdDate?: string;
  createdRecordAt?: Date;
  imageUrl?: string;
  galleryImageUrls?: string[];
  image?: {
    dataUrl?: string;
  };
};

const fallbackImageUrl =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=96&q=80";

export async function getProductsFromDb() {
  const db = await getMongoDb();
  const productDocuments = await db
    .collection<ProductDocument>("products")
    .find({})
    .sort({ createdRecordAt: -1 })
    .toArray();

  return productDocuments.map(toProduct);
}

export async function getProductBySlugFromDb(slug: string) {
  const db = await getMongoDb();
  const productDocument = await db
    .collection<ProductDocument>("products")
    .findOne({ slug });

  return productDocument ? toProduct(productDocument) : null;
}

function toProduct(document: ProductDocument): Product {
  return {
    id: document.id ?? document._id?.toString() ?? "",
    slug: document.slug,
    name: document.name ?? "Untitled Product",
    category: document.category ?? "Uncategorized",
    price: Number(document.price ?? 0),
    stock: Number(document.stock ?? 0),
    status: document.status ?? "Active",
    createdDate:
      document.createdDate ??
      document.createdRecordAt?.toISOString().slice(0, 10) ??
      "",
    imageUrl:
      document.imageUrl ??
      document.image?.dataUrl ??
      document.galleryImageUrls?.[0] ??
      fallbackImageUrl,
    galleryImageUrls: document.galleryImageUrls,
  };
}
