const PROJECT_ID = process.env.FIREBASE_PROJECT_ID;
const API_KEY = process.env.FIREBASE_API_KEY;
const BASE_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

const COLLECTION_NAME = "products";

const encodeValue = (value) => {
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "number") return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
  if (typeof value === "boolean") return { booleanValue: value };
  return { stringValue: String(value) };
};

const encodeFields = (data) =>
  Object.fromEntries(
    Object.entries(data).map(([key, value]) => [key, encodeValue(value)])
  );

const decodeValue = (value) => {
  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("booleanValue" in value) return value.booleanValue;
  return null;
};

const decodeDocument = (document) => {
  const id = document.name.split("/").pop();
  const data = Object.fromEntries(
    Object.entries(document.fields || {}).map(([key, value]) => [key, decodeValue(value)])
  );
  return { id, ...data };
};

const firestoreRequest = async (path, options = {}) => {
  const url = `${BASE_URL}${path}?key=${API_KEY}`;
  const response = await fetch(url, options);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const error = new Error(
      errorBody.error?.message || "Error al conectar con Firestore"
    );
    error.statusCode = response.status === 403 ? 500 : 500;
    throw error;
  }

  if (response.status === 204) {
    return true;
  }

  return response.json();
};

export const ProductModel = {
  async getAll() {
    const result = await firestoreRequest(`/${COLLECTION_NAME}`);
    if (!result?.documents) return [];
    return result.documents.map(decodeDocument);
  },

  async getById(id) {
    const document = await firestoreRequest(`/${COLLECTION_NAME}/${id}`);
    if (!document) return null;
    return decodeDocument(document);
  },

  async create(productData) {
    const result = await firestoreRequest(`/${COLLECTION_NAME}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields: encodeFields(productData) }),
    });

    return decodeDocument(result);
  },

  async delete(id) {
    const existing = await this.getById(id);
    if (!existing) return false;

    await firestoreRequest(`/${COLLECTION_NAME}/${id}`, { method: "DELETE" });
    return true;
  },
};
