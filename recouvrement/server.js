const express = require("express")
const mongoose = require('mongoose');
const connectDB = require("./config/db")
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger/swagger");
const cors = require('cors' );
const usersRoutes = require("./routes/users");
const clientsRoutes = require("./routes/clients");
const facturesRoutes = require("./routes/factures");
const paiements = require("./routes/paiements");
const actions= require("./routes/actions");

const app = express()


app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
connectDB()


app.use(express.json())
app.use(cors()); 
app.use("/api/users", usersRoutes)
app.use("/clients", clientsRoutes);
app.use("/api/factures", facturesRoutes);
app.use("/api/paiements", paiements);
app.use("/api/actions", actions);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

if (require.main === module) {
  app.listen(4000, () => {
    console.log("Server running on port 4000")
  })
}

module.exports = app;
