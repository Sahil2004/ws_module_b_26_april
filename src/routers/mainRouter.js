import { Router } from "express";
import { login } from "../controllers/auth.js";
import { dashboard } from "../controllers/dashboard.js";
import { addCompany, updateCompany, viewCompany } from "../controllers/companies.js";
import { createProduct, newProductPage, products } from "../controllers/products.js";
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

export { router as mainRouter }