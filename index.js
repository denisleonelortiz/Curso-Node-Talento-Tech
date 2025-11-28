import express from "express"
import cors from "cors"
import productsRoutes from "./routes/productsRoutes.js"
import authRouter from "./routes/authRoutes.js"
import morgan from "morgan"

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())
app.use(morgan("dev"))


app.get("/html",(req, res)=> {
    res.send("Devolviendo un HTML")
})

app.get("/json",(req, res)=> {
    res.send("Devolviendo datos Json")
})

app.use("/product", productsRoutes)
app.use("/auth", authRouter)


// app.get("/product",(req, res)=> {
//     const {category, state} = req.query
//     res.send(`Devolviendo datos del producto categoria:${category} y estado:${state}`)
// })


app.use((req, res, next) => {
    res.status(404).send("Pagina no encontrada")
})


app.listen(PORT, ()=> {
    console.log(`Servidor escuchando en puerto ${PORT}`);
})

