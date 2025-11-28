import express from "express"
import { addProduct, deleteProduct, getAllProducts, getProductByCategory, getProductById } from "../controllers/productController.js"
import { authentication } from "../middlewares/authentication.js"


const router = express.Router()

router.get("/all", getAllProducts)
router.get("/:id", getProductById)
router.get("/", getProductByCategory)
router.post("/", authentication, addProduct)
router.delete("/:id", authentication, deleteProduct)

export default router