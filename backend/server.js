
const express = require("express");
const cors = require("cors");

const crmRoutes = require("./routes/crm");
const helpdeskRoutes = require("./routes/helpdesk");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Employee Task Dashboard API is running");
});

// CRM API
app.use("/api/crm", crmRoutes);

// Helpdesk API
app.use("/api/helpdesk", helpdeskRoutes);

// Server
const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
