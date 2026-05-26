require("dotenv").config()
const express=require("express")
const app=express();
const port=5000
const connectDB=require("./config/db");
const userRoutes=require("./routes/userRoutes")
const supplierRoutes=require("./routes/supplierRoute");
const deliveryRoutes=require("./routes/deliveryRoutes");
const shipmentRoutes = require('./routes/shipmentRoutes');


// const cookieParser = require("cookie-parser");
const cors=require("cors")




app.use(express.json());
app.use(cors())
app.use("/api/users",userRoutes);
app.use("/api/suppliers",supplierRoutes)
app.use("/api/deliveries",deliveryRoutes)
app.use('/api/shipments', shipmentRoutes);

connectDB();

app.listen(port,()=>{
    console.log(`server is up on ${port} `)
})