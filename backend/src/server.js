
require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 5000;

// Local computer par server start hoga
if (require.main === module) {
  app.listen(PORT, () => {
    console.log("Pet Shelter API running on port " + PORT);
  });
}

// Vercel ke liye Express app export
module.exports = app;