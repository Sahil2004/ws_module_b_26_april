import { prisma } from "../db/db.js";

export async function addCompany(req, res) {
    const pwd = req.body.pwd;
    if (pwd !== 'admin') {
        res.sendStatus(401)
    }
    const { name, description, address, email, tel, oname, omobile, oemail, cname, cmobile, cemail } = req.body;
    const owner = await prisma.user.upsert({
        update: {},
        create: {
            name: oname,
            mobile: parseInt(omobile),
            email: oemail
        },
        where: {
            email: oemail
        }
    })
    const contact = await prisma.user.upsert({
        update: {},
        create: {
            name: cname,
            mobile: parseInt(cmobile),
            email: cemail
        },
        where: {
            email: cemail
        }
    })
    const company = await prisma.company.create({
        data: {
            name: name,
            address: address,
            description: description,
            email: email,
            tel: parseInt(tel),
            owner_id: owner.id,
            contact_id: contact.id
        }
    })
    const companies = await prisma.company.findMany({
        include: {
            owner: true,
            contact: true
        }
    })
    res.render("dashboard", {
        companies: companies
    })
}

export async function viewCompany(req, res) {
    const pwd = req.query.pwd;
    const id = req.params.id;
    if (pwd !== 'admin') {
        res.sendStatus(401)
    }
    const company = await prisma.company.findUnique({
        where: {
            id
        },
        include: {
            owner: true,
            contact: true,
            products: true
        }
    })
    res.render("company", {
        comp: company
    })
}

export async function updateCompany(req, res) {
    const pwd = req.body.pwd;
    const id = req.params.id
    if (pwd !== 'admin') {
        res.sendStatus(401)
    }
    const { name, description, address, email, tel, oname, omobile, oemail, cname, cmobile, cemail, deactivated } = req.body;
    const owner = await prisma.user.update({
        data: {
            name: oname,
            mobile: parseInt(omobile),
            email: oemail
        },
        where: {
            email: oemail
        }
    })
    const contact = await prisma.user.update({
        data: {
            name: cname,
            mobile: parseInt(cmobile),
            email: cemail
        },
        where: {
            email: cemail
        }
    })
    const d = deactivated === "on" ? true : false;
    if (d) {
        await prisma.product.updateMany({
            data: {
                isHidden: true
            },
            where: {
                companyId: id
            }
        })
    }
    const company = await prisma.company.update({
        data: {
            name: name,
            address: address,
            description: description,
            email: email,
            tel: parseInt(tel),
            is_deactivated: d
        },
        where: {
            id
        },
        include: {
            owner: true,
            contact: true,
            products: true
        }
    })
    res.render("company", {
        comp: company
    })
}