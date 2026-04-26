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

export async function product(req, res) {
    const pwd = req.query.pwd
    if (pwd !== 'admin') {
        res.sendStatus(401)
    }
    const product = await prisma.product.findFirst({
        include: {
            company: true
        },
        where: {
            GTIN: req.params.gtin
        }
    })
    const language = req.query.lang ?? "en"
    res.render("product", {
        data: product,
        lang: language
    })
}

export async function updateProduct(req, res) {
    let p = req.body.pwd;
    const gtin = req.params.gtin
    if (p !== 'admin') {
        res.sendStatus(401)
    }
    const d = req.body.isHidden === "on" ? true : false;
    let { pwd, isHidden, image, ...body } = req.body
    body.GTIN = parseInt(body.GTIN)
    body.grossWeight = parseInt(body.grossWeight)
    body.netWeight = parseInt(body.netWeight)
    body.weight = parseInt(body.weight)
    const product = await prisma.product.update({
        data: {
            ...body,
            image: req.file?.path ?? "uploads/default.png",
            isHidden: d
        },
        where: {
            GTIN: gtin
        },
        include: {
            company: true
        }
    })
    const products = await prisma.product.findMany()
    res.render("products", {
        data: products,
        lang: "en"
    })
}

export async function deleteProduct(req, res) {
    let p = req.query.pwd;
    const gtin = req.params.gtin
    if (p !== 'admin') {
        res.sendStatus(401)
    }
    const product = await prisma.product.findFirst({
        where: {
            GTIN: gtin
        },
        include: {
            company: true
        }
    })
    if (product.isHidden) {
        await prisma.product.delete({
            where: {
                GTIN: gtin
            }
        })
        const products = await prisma.product.findMany()
        res.render("products", {
            data: products,
            lang: "en"
        })
    } else {
        res.render("product", {
            data: product,
            lang: "en",
            error: "Cannot delete non-hidden product."
        })
    }
}

export async function productsList(req, res) {
    let keyword = req.query.query ?? "";
    const page = req.query?.page ?? 1;
    const count = await prisma.product.count()
    let products = await prisma.product.findMany({
        include: {
            company: {
                include: {
                    owner: true,
                    contact: true
                }
            }
        },
        where: {
            isHidden: false,
            OR: [
                { name: { contains: keyword, mode: 'insensitive' } },
                { nameFr: { contains: keyword, mode: 'insensitive' } },
                { description: { contains: keyword, mode: 'insensitive' } },
                { descriptionFr: { contains: keyword, mode: 'insensitive' } },
            ]
        },
        skip: (page - 1) * 10,
        take: 10
    })
    let result = products.map(p => {
        return {
            name: {
                en: p.name,
                fr: p.nameFr
            },
            description: {
                en: p.description,
                fr: p.descriptionFr
            },
            gtin: p.GTIN.toString(),
            brand: p.brandName,
            countryOfOrigin: p.country,
            weight: {
                gross: p.grossWeight,
                net: p.netWeight,
                unit: p.weight,
            },
            company: {
                companyName: p.company.name,
                companyAddress: p.company.address,
                companyTelephone: p.company.tel,
                companyEmail: p.company.email,
                owner: {
                    name: p.company.owner.name,
                    mobileNumber: p.company.owner.mobile,
                    email: p.company.owner.email
                },
                contact: {
                    name: p.company.contact.name,
                    mobileNumber: p.company.contact.mobile,
                    email: p.company.contact.email
                }
            }
        }
    })
    res.status(200).json({
        data: result,
        pagination: {
            per_page: 10,
            total_pages: Math.ceil(count / 10.0),
            current_page: page,
            next_page_url: page === Math.ceil(count / 10.0) ? null : '/ws_module_b/products.json?page=' + (page + 1).toString(),
            prev_page_url: page === 1 ? null : '/ws_module_b/products.json?page=' + (page - 1).toString()
        }
    })
}

export async function productInfo(req, res) {
    let gtin = req.params.gtin
    if (!gtin) {
        res.sendStatus(400)
    }
    let p = await prisma.product.findFirst({
        include: {
            company: {
                include: {
                    owner: true,
                    contact: true
                }
            }
        },
        where: {
            isHidden: false,
            GTIN: gtin
        }
    })
    if (!p) res.sendStatus(404)
    let result = {
        name: {
            en: p.name,
            fr: p.nameFr
        },
        description: {
            en: p.description,
            fr: p.descriptionFr
        },
        gtin: p.GTIN.toString(),
        brand: p.brandName,
        countryOfOrigin: p.country,
        weight: {
            gross: p.grossWeight,
            net: p.netWeight,
            unit: p.weight,
        },
        company: {
            companyName: p.company.name,
            companyAddress: p.company.address,
            companyTelephone: p.company.tel,
            companyEmail: p.company.email,
            owner: {
                name: p.company.owner.name,
                mobileNumber: p.company.owner.mobile,
                email: p.company.owner.email
            },
            contact: {
                name: p.company.contact.name,
                mobileNumber: p.company.contact.mobile,
                email: p.company.contact.email
            }
        }
    }
    res.status(200).json(result)
}

export async function showVerification(req, res) {
    res.render("verification")
}

export async function verification(req, res) {
    const codes = req.body.codes;
    const result = codes.split("\n").map(async (c) => {
        const r = await prisma.product.findFirst({
            where: {
                GTIN: parseInt(c)
            }
        })
        return {
            code: c,
            status: r ? true : false
        }
    })
    const final = await Promise.all(result)
    let allValid = true;
    final.forEach(f => {
        if (f.status === false) {
            allValid = false;
        }
    })
    res.render("verification", {
        data: final,
        allValid: allValid
    })
}

export async function productPage(req, res) {
    const gtin = req.query.gtin;
    const lang = req.query.lang ?? "en";
    const product = await prisma.product.findFirst({
        include: {
            company: true,
        },
        where: {
            GTIN: gtin
        }
    })
    res.render("productPublic", {
        data: product,
        lang: lang
    })
}