import { prisma } from "../db/db.js"

export async function login(req, res) {
    res.render("login")
}