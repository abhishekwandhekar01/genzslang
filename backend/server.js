const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;


app.use("/api/slang", require("./routes/slangRoutes"));


app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});