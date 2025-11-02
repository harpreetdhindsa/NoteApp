import dotenv from "dotenv";
dotenv.config();
console.log("ENV LOADED:", process.env.DB_CONN);

import { connect } from "./connect.js"; // connect to MongoDB
import app from "./server.js"; // import app instance from server.js

const PORT = process.env.PORT || 3000;

connect(process.env.DB_CONN)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((e) => console.error(e));
