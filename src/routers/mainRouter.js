import { Router } from "express";
import { login } from "../controllers/auth.js";
import { dashboard } from "../controllers/dashboard.js";
import { addCompany, updateCompany, viewCompany } from "../controllers/companies.js";
import { createProduct, deleteProduct, newProductPage, product, productInfo, productPage, products, productsList, showVerification, updateProduct, verification } from "../controllers/products.js";
import { upload } from "../utils/upload.js";

const router = Router()

router.get("/login", login)
router.post("/dashboard", dashboard)
router.get("/dashboard", dashboard)
router.post("/companies", addCompany)
router.get("/company/:id", viewCompany)
router.post("/company/:id", updateCompany)
router.get("/products", products)
router.post("/products", upload.single("image"), createProduct)
router.get("/products/new", newProductPage)
router.get("/products/:gtin.json", productInfo)
router.get("/products/:gtin", product)
router.post("/products/:gtin", upload.single("image"), updateProduct)
router.get("/products/:gtin/delete", deleteProduct)
router.get("/products.json", productsList)
router.get("/verification", showVerification)
router.post("/verification", verification)
router.get("/01/:gtin", productPage)

export { router as mainRouter }