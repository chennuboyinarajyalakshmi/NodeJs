const dotenv = require("dotenv").config(); // 👈 Make sure to load env vars before using them
const connectToDB = require("./database/db");
const authRoutes=require("./routes/auth-routes")
const homeRoutes=require("./routes/home-routes")
const adminRoutes=require("./routes/admin-routes")
const uploadImageRoutes=require("./routes/image-routes")
const express = require("express");
const app = express();

//Middlewares
app.use(express.json())

app.use('/api/auth',authRoutes)
app.use("/api/home",homeRoutes)
app.use("/api/admin",adminRoutes)
app.use("/api/image",uploadImageRoutes)

connectToDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
