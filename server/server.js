const express = require("express");
const bodyParser = require("body-parser");
const db = require("./models");
const cookieParser = require("cookie-parser");
require('dotenv').config();

const app = express();
const port=process.env.PORT ||3000
app.use(bodyParser.json());
app.use(cookieParser());

app.use("/api/customers", require("./routes/customer"));
app.use("/api/users",require("./routes/users"));
app.use("/api/package",require("./routes/travelPackage"));
app.use("/api/booking",require("./routes/packageBooking"));
db.sequelize.sync()
  .then(() => {
    console.log("Database connected");
  });

app.listen(port, () => {
  console.log("Server running on port 3000");
});
