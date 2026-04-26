import { prisma } from "../db/db.js";

export async function dashboard(req, res) {
    let pwd = req.body?.pwd;
    if (!pwd) pwd = req.query.pwd
    if (pwd !== 'admin') {
        res.sendStatus(401)
    }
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