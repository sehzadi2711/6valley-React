const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const productRoutes = require("./routes/productRoutes");
const contactRoutes = require("./routes/contactRoutes");
const pageRoutes = require("./routes/pageRoutes");
const teamRoutes = require("./routes/teamRoutes");

const app = express();

app.use(express.json());

app.use(cors());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/valley-react");

// Routes
app.use("/", productRoutes);
app.use("/", contactRoutes);
app.use("/", pageRoutes);
app.use("/", teamRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
