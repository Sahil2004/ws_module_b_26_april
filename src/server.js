import express from "express"
import cors from "cors"
import { mainRouter } from "./routers/mainRouter.js"

const app = express()

app.use(cors({
    origin: "*",
    methods: ["POST", "PUT", "GET", "DELETE"]
}))

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.set("view engine", "ejs")
app.set("views", "views/")

app.use("/uploads", express.static("uploads"))
app.use("/ws_module_b", mainRouter)
app.use(express.static("public"))

app.listen(4001, () => {
    console.log("Listening on http://localhost:4001/ws_module_b")
})