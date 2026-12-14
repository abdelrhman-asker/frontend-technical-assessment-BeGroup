import type {
  Product,
  ProductDimensions,
  ProductMetadata,
  ProductReview,
  ProductsResponse,
} from "@/types/product";
// importing ApiGet and ApiError from the client module to make API requests and handle errors 
import { apiGet, ApiError } from "./client";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isNonNegativeInteger(value: unknown): value is number {
  return isFiniteNumber(value) && Number.isInteger(value) && value >= 0;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isProductDimensions(value: unknown): value is ProductDimensions {
  return (
    isRecord(value) &&
    isFiniteNumber(value.width) &&
    isFiniteNumber(value.height) &&
    isFiniteNumber(value.depth)
  );
}

function isProductReview(value: unknown): value is ProductReview {
  return (
    isRecord(value) &&
    isFiniteNumber(value.rating) &&
    typeof value.comment === "string" &&
    typeof value.date === "string" &&
    typeof value.reviewerName === "string" &&
    typeof value.reviewerEmail === "string"
  );
}

function isProductMetadata(value: unknown): value is ProductMetadata {
  return (
    isRecord(value) &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string" &&
    typeof value.barcode === "string" &&
    typeof value.qrCode === "string"
  );
}

function isProduct(value: unknown): value is Product {
  return (
    isRecord(value) &&
    isFiniteNumber(value.id) &&
    Number.isInteger(value.id) &&
    value.id > 0 &&
    typeof value.title === "string" &&
    typeof value.description === "string" &&
    typeof value.category === "string" &&
    isFiniteNumber(value.price) &&
    isFiniteNumber(value.discountPercentage) &&
    isFiniteNumber(value.rating) &&
    isNonNegativeInteger(value.stock) &&
    (value.brand === undefined || typeof value.brand === "string") &&
    typeof value.thumbnail === "string" &&
    isStringArray(value.images) &&
    isStringArray(value.tags) &&
    typeof value.sku === "string" &&
    isFiniteNumber(value.weight) &&
    isProductDimensions(value.dimensions) &&
    typeof value.warrantyInformation === "string" &&
    typeof value.shippingInformation === "string" &&
    typeof value.availabilityStatus === "string" &&
    Array.isArray(value.reviews) &&
    value.reviews.every(isProductReview) &&
    typeof value.returnPolicy === "string" &&
    isNonNegativeInteger(value.minimumOrderQuantity) &&
    isProductMetadata(value.meta)
  );
}

function isProductsResponse(value: unknown): value is ProductsResponse {
  return (
    isRecord(value) &&
    Array.isArray(value.products) &&
    value.products.every(isProduct) &&
    isNonNegativeInteger(value.total) &&
    isNonNegativeInteger(value.skip) &&
    isNonNegativeInteger(value.limit)
  );
}

export async function getProducts(): Promise<Product[]> {
  const response = await apiGet("/products?limit=0", isProductsResponse);

  return response.products;
}

export async function getProductById(id: number): Promise<Product | null> {
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  try {
    return await apiGet(`/products/${id}`, isProduct);
  } catch (error: unknown) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }

    throw error;
  }
}
