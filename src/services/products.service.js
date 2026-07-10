import { ProductModel } from "../models/product.model.js";

export const ProductsService = {
  async getAllProducts() {
    return ProductModel.getAll();
  },

  async getProductById(id) {
    const product = await ProductModel.getById(id);

    if (!product) {
      const error = new Error("Producto no encontrado");
      error.statusCode = 404;
      throw error;
    }

    return product;
  },

  async createProduct(productData) {
    const { title, price, description, category, image } = productData;

    if (!title || price === undefined || !category) {
      const error = new Error("Los campos title, price y category son obligatorios");
      error.statusCode = 400;
      throw error;
    }

    if (typeof price !== "number" || price < 0) {
      const error = new Error("El precio debe ser un número mayor o igual a 0");
      error.statusCode = 400;
      throw error;
    }

    const newProduct = {
      title,
      price,
      category,
      description: description || "",
      image: image || "",
      createdAt: new Date().toISOString(),
    };

    return ProductModel.create(newProduct);
  },

  async deleteProduct(id) {
    const deleted = await ProductModel.delete(id);

    if (!deleted) {
      const error = new Error("Producto no encontrado");
      error.statusCode = 404;
      throw error;
    }

    return { message: "Producto eliminado correctamente" };
  },
};
