import express from 'express'
import dotenv from 'dotenv'
import connectDB from './Config/db.js'
import cors from "cors";
import contactRoutes from './Routers/contactRoutes.js'


dotenv.config()

const app = express()
app.use(cors({
    origin: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const port = process.env.PORT || 5000


// create a API OF CRUD 

app.use("/api/contacts", contactRoutes);



connectDB()

app.listen(port, () =>
    console.log(`Server started on port ${port}`)
)


