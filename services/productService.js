import { addProduct, deleteProduct, getAllProducts, getProductByCategory, getProductById } from "../models/productModel.js"

export const serviceGetAllProducts = async () => {
    const data = await getAllProducts()
    return data
}

export const serviceGetProductById = async (id) => {
    const response = await getProductById(id)
    return response
}

export const serviceGetProductByCategory = async (category, name) => {
    const response = await getProductByCategory(category, name)
    return response
}

export const serviceAddProduct = async (product) => {
    const response = await addProduct(product)
    return response
}

export const serviceDeleteProduct = async (id) => {
    const response = await deleteProduct(id)
    return response
}