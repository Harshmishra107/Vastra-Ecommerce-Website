const dotenv= require("dotenv");
const express= require("express");
const cors= require("cors");
const connectDB= require('./config/db.js');
const userRoutes= require('./routes/authRoutes.js');
const productRoutes = require("./routes/productRoutes.js");
const orderRoutes= require("./routes/orderRoutes");
const paymentRoutes= require("./routes/paymentRoutes.js");
const analyticsRoutes= require("./routes/analyticsRoutes.js");


dotenv.config();
const app= express();

connectDB();
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', process.env.FRONTEND_URL],
  credentials: true
}));



app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get('/', (req,res)=>{
    res.send("working fine");
});

app.use('/api/auth', userRoutes );
app.use('/api/products', productRoutes );
app.use('/api/orders', orderRoutes );
app.use('/api/payment', paymentRoutes );
app.use('/api/analytics', analyticsRoutes);


const PORT= process.env.PORT|| 5000;

app.listen(PORT, ()=>{
    console.log("Server Running successful");
})