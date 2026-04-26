import { prisma } from "../db/db.js";

export async function products(req, res) {
    const pwd = req.query.pwd
    if (pwd !== 'admin') {
        res.sendStatus(401)
    }
    const products = await prisma.product.findMany({
        include: {
            company: true
        }
    })
    res.render("products", {
        data: products
    })
}