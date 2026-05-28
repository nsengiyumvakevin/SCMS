require("dotenv").config()
const express=require("express")
const app=express();
const port=5000
const connectDB=require("./config/db");
const supplierRoutes=require("./routes/supplierRoute");
const deliveryRoutes=require("./routes/deliveryRoutes");
const shipmentRoutes = require('./routes/shipmentRoutes');
const authRoutes=require("./routes/authRoutes")


// const cookieParser = require("cookie-parser");
const cors=require("cors")




app.use(express.json());
app.use(cors())
app.use("/api/suppliers",supplierRoutes)
app.use("/api/deliveries",deliveryRoutes)
app.use('/api/shipments', shipmentRoutes);
app.use("/api/auth",authRoutes)

connectDB();

app.listen(port,()=>{
    console.log(`server is up on ${port} `)
})