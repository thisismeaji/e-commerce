import { ObjectId } from "mongodb";

import { type Category } from "@/lib/dashboard-dummy-data";
import { getMongoDb } from "@/lib/mongodb";

type CategoryDocument = Partial<Omit<Category, "_id">> & {
  _id?: ObjectId;
  createdRecordAt?: Date | string;
};

export async function getCategoriesFromDb() {
  try {
    const db = await getMongoDb();
    const categories = await db
      .collection<CategoryDocument>("categories")
      .find({})
      .sort({ createdRecordAt: -1 })
      .toArray();

    return categories.map(serializeCategory);
  } catch {
    return [];
  }
}

function serializeCategory(category: CategoryDocument): Category {
  const createdRecordAt = category.createdRecordAt;

  return {
    _id: category._id?.toString(),
    id: category.id ?? category._id?.toString() ?? "",
    name: category.name ?? "",
    slug: category.slug ?? "",
    productCount: category.productCount ?? 0,
    status: category.status ?? "Active",
    createdDate:
      category.createdDate ??
      (createdRecordAt instanceof Date
        ? createdRecordAt.toISOString().slice(0, 10)
        : ""),
    metaTitle: category.metaTitle,
    metaDescription: category.metaDescription,
    metaKeywords: category.metaKeywords,
  };
}
