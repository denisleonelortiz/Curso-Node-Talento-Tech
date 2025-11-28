import { serviceGetProductById, serviceGetProductByCategory, serviceGetAllProducts, serviceAddProduct, serviceDeleteProduct } from "../services/productService.js"

export const getAllProducts = async (req, res) => {
    const response = await serviceGetAllProducts()
    res.send(response)
}

export const getProductById = async (req, res) => {
    const { id } = req.params
    const response = await serviceGetProductById(id)
    res.send(response)
}

export const getProductByCategory = async (req, res) => {
    const { category, name } = req.query
    const response = await serviceGetProductByCategory(category, name)
    res.send(response)
}

export const addProduct = async (req, res) => {
    const product = req.body

    if (!product.category || !product.description || !product.name || !product.price || !product.stock) {
        res.status(400).json({ error: "Faltan campos en el producto" })
    }

    try {
        const response = await serviceAddProduct(product)
        res.json({
            mensaje: "Producto creado",
            producto: response
        })
    } catch (error) {
        console.error("Error al crear el producto", error)
        res.status(500).json({ error: "Error al crear producto" })
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params
        const response = await serviceDeleteProduct(id)
        res.json({...response})
    } catch (error) {
        console.error(error)
        res.status(500).json({error: "Error al borrar producto"})
    }
}