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
    const language = req.query.lang ?? "en"
    res.render("products", {
        data: products,
        lang: language
    })
}

export async function newProductPage(req, res) {
    let { pwd } = req.query;
    if (pwd !== 'admin') {
        res.sendStatus(401)
    }
    const companies = await prisma.company.findMany({
        select: {
            id: true,
            name: true,
        },
        where: {
            is_deactivated: false
        }
    })
    res.render("newProduct", {
        companies: companies
    })
}

export async function createProduct(req, res) {
    let { pwd, ...body } = req.body;
    if (pwd !== 'admin') {
        res.sendStatus(401)
    }
    const len = body.GTIN.length;
    if (len > 14 || len < 13) {
        const companies = await prisma.company.findMany({
            select: {
                id: true,
                name: true,
            },
            where: {
                is_deactivated: false
            }
        })
        res.render("newProduct", {
            error: "Length of GTIN should be between 13 and 14 integers",
            companies: companies
        })
    }
    body.image = req.file?.path ?? "uploads/default.png";
    body.GTIN = parseInt(body.GTIN)
    body.grossWeight = parseInt(body.grossWeight)
    body.netWeight = parseInt(body.netWeight)
    body.weight = parseInt(body.weight)
    const prod = await prisma.product.findFirst({
        where: {
            GTIN: body.GTIN
        }
    })
    if (prod) {
        const companies = await prisma.company.findMany({
            select: {
                id: true,
                name: true,
            },
            where: {
                is_deactivated: false
            }
        })
        res.render("newProduct", {
            error: "GTIN is already taken. Choose another.",
            companies: companies
        })
    }
    const product = await prisma.product.create({
        data: body,
    })
    const products = await prisma.product.findMany()
    res.render("products", {
        data: products,
        lang: "en"
    })
}