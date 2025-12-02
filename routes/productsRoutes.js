import express from "express"
import { addProduct, deleteProduct, getAllProducts, getProductByCategory, getProductById } from "../controllers/productController.js"
import { authentication } from "../middlewares/authentication.js"


const router = express.Router()

router.get("/products", getAllProducts)
router.get("/products/:id", getProductById)
router.get("/", getProductByCategory)
router.post("/products/create", authentication, addProduct)
router.delete("/products/:id", authentication, deleteProduct)

export default router