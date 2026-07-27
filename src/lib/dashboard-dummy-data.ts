export type Product = {
  id: string;
  slug?: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "Active" | "Draft" | "Out of Stock";
  createdDate: string;
  imageUrl: string;
  galleryImageUrls?: string[];
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  status: "Active" | "Inactive";
  joinedDate: string;
};

export type Order = {
  id: string;
  customerId: string;
  productId: string;
  date: string;
  paymentStatus: "Paid" | "Pending" | "Failed" | "Refunded";
  orderStatus: "Processing" | "Delivered" | "Completed" | "Cancelled";
  totalAmount: number;
};

export type BlogArticle = {
  _id?: string;
  no: number;
  thumbnail: string;
  title: string;
  content?: string;
  category: string;
  author: string;
  views: number;
  status: "Published" | "Draft" | "Archived";
  createdAt: string;
  updatedAt: string;
};

export type Category = {
  _id?: string;
  id: string;
  name: string;
  slug: string;
  productCount: number;
  status: "Active" | "Inactive";
  createdDate: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
};

const productCatalogBase: Product[] = [
  {
    id: "PRD-1001",
    name: "Everyday Cotton T-Shirt",
    category: "Apparel",
    price: 24.99,
    stock: 128,
    status: "Active",
    createdDate: "2026-07-01",
    imageUrl:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=96&q=80",
  },
  {
    id: "PRD-1002",
    name: "Minimal Leather Wallet",
    category: "Accessories",
    price: 48.5,
    stock: 42,
    status: "Active",
    createdDate: "2026-07-03",
    imageUrl:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=96&q=80",
  },
  {
    id: "PRD-1003",
    name: "Ceramic Coffee Mug",
    category: "Home",
    price: 18,
    stock: 0,
    status: "Out of Stock",
    createdDate: "2026-07-05",
    imageUrl:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=96&q=80",
  },
  {
    id: "PRD-1004",
    name: "Running Sneakers",
    category: "Footwear",
    price: 89.99,
    stock: 64,
    status: "Draft",
    createdDate: "2026-07-08",
    imageUrl:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=96&q=80",
  },
];

const generatedProductNames = [
  "Classic Oxford Shirt",
  "Relaxed Denim Jacket",
  "Slim Chino Pants",
  "Canvas Tote Bag",
  "Stainless Steel Tumbler",
  "Wireless Charging Pad",
  "Desk Organizer Tray",
  "Linen Throw Pillow",
  "Performance Running Socks",
  "Compact Travel Backpack",
  "Matte Phone Case",
  "Bamboo Cutting Board",
  "Aromatherapy Candle",
  "Foldable Laptop Stand",
  "Soft Knit Beanie",
  "Waterproof Rain Jacket",
  "Minimalist Wall Clock",
  "Insulated Lunch Box",
  "Bluetooth Speaker Mini",
  "Leather Key Holder",
  "Cotton Bath Towel",
  "Nonstick Frying Pan",
  "Memory Foam Slippers",
  "Adjustable Baseball Cap",
];

const generatedCategories = [
  "Apparel",
  "Accessories",
  "Home",
  "Footwear",
  "Electronics",
  "Kitchen",
  "Lifestyle",
  "Travel",
];

const generatedImageUrls = [
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=96&q=80",
  "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=96&q=80",
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=96&q=80",
  "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=96&q=80",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=96&q=80",
  "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=96&q=80",
  "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=96&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=96&q=80",
];

const generatedStatuses: Product["status"][] = [
  "Active",
  "Active",
  "Active",
  "Draft",
  "Out of Stock",
];

export const products: Product[] = [
  ...productCatalogBase,
  ...Array.from({ length: 96 }, (_, index) => {
    const productNumber = index + 5;
    const category = generatedCategories[index % generatedCategories.length];
    const status = generatedStatuses[index % generatedStatuses.length];
    const stock = status === "Out of Stock" ? 0 : 12 + ((index * 17) % 140);
    const price = Number((14.99 + ((index * 7.35) % 185)).toFixed(2));
    const createdDay = String(((productNumber - 1) % 28) + 1).padStart(2, "0");
    const name =
      generatedProductNames[index % generatedProductNames.length] +
      ` ${Math.floor(index / generatedProductNames.length) + 1}`;

    return {
      id: `PRD-${1000 + productNumber}`,
      name,
      category,
      price,
      stock,
      status,
      createdDate: `2026-07-${createdDay}`,
      imageUrl: generatedImageUrls[index % generatedImageUrls.length],
    };
  }),
];

export const customers: Customer[] = [
  {
    id: "CUS-2001",
    name: "Maya Hartono",
    email: "maya.hartono@example.com",
    phone: "+62 812-4400-1001",
    address: "Jakarta, Indonesia",
    totalOrders: 2,
    totalSpent: 73.49,
    status: "Active",
    joinedDate: "2026-06-20",
  },
  {
    id: "CUS-2002",
    name: "Rafi Pratama",
    email: "rafi.pratama@example.com",
    phone: "+62 813-2200-1002",
    address: "Bandung, Indonesia",
    totalOrders: 1,
    totalSpent: 89.99,
    status: "Active",
    joinedDate: "2026-06-24",
  },
  {
    id: "CUS-2003",
    name: "Nadia Wijaya",
    email: "nadia.wijaya@example.com",
    phone: "+62 811-7700-1003",
    address: "Surabaya, Indonesia",
    totalOrders: 1,
    totalSpent: 18,
    status: "Inactive",
    joinedDate: "2026-07-02",
  },
];

export const orders: Order[] = [
  {
    id: "ORD-3001",
    customerId: "CUS-2001",
    productId: "PRD-1001",
    date: "2026-07-10",
    paymentStatus: "Paid",
    orderStatus: "Completed",
    totalAmount: 24.99,
  },
  {
    id: "ORD-3002",
    customerId: "CUS-2001",
    productId: "PRD-1002",
    date: "2026-07-12",
    paymentStatus: "Paid",
    orderStatus: "Delivered",
    totalAmount: 48.5,
  },
  {
    id: "ORD-3003",
    customerId: "CUS-2002",
    productId: "PRD-1004",
    date: "2026-07-14",
    paymentStatus: "Pending",
    orderStatus: "Processing",
    totalAmount: 89.99,
  },
  {
    id: "ORD-3004",
    customerId: "CUS-2003",
    productId: "PRD-1003",
    date: "2026-07-16",
    paymentStatus: "Refunded",
    orderStatus: "Cancelled",
    totalAmount: 18,
  },
];

export const blogArticles: BlogArticle[] = [
  {
    no: 1,
    thumbnail:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=96&q=80",
    title: "How to Choose the Right Product",
    category: "Guide",
    author: "Admin",
    views: 1240,
    status: "Published",
    createdAt: "2026-07-01",
    updatedAt: "2026-07-10",
  },
  {
    no: 2,
    thumbnail:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=96&q=80",
    title: "Online Shopping Trends This Year",
    category: "Marketing",
    author: "Admin",
    views: 860,
    status: "Draft",
    createdAt: "2026-07-04",
    updatedAt: "2026-07-12",
  },
  {
    no: 3,
    thumbnail:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=96&q=80",
    title: "Promotion Strategies for Online Stores",
    category: "Promotion",
    author: "Editor",
    views: 2315,
    status: "Published",
    createdAt: "2026-07-08",
    updatedAt: "2026-07-15",
  },
];

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function getProduct(productId: string) {
  return products.find((product) => product.id === productId);
}

export function getProductSlug(productName: string) {
  return productName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getProductBySlug(slug: string) {
  return products.find((product) => getProductSlug(product.name) === slug);
}

export function getBlogSlug(articleTitle: string) {
  return articleTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getBlogArticleBySlug(slug: string) {
  return blogArticles.find((article) => getBlogSlug(article.title) === slug);
}

export function getCustomer(customerId: string) {
  return customers.find((customer) => customer.id === customerId);
}

export const enrichedOrders = orders.map((order) => {
  const product = getProduct(order.productId);
  const customer = getCustomer(order.customerId);

  return {
    ...order,
    customerName: customer?.name ?? "Unknown Customer",
    productName: product?.name ?? "Unknown Product",
  };
});

export type EnrichedOrder = (typeof enrichedOrders)[number];

export const dashboardOrders = enrichedOrders.map((order, index) => ({
  id: index + 1,
  header: order.customerName,
  type: order.productName,
  status: order.orderStatus,
  target: order.date,
  limit: order.paymentStatus,
  reviewer: formatCurrency(order.totalAmount),
}));
