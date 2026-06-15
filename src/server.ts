import app from "./app.js";
import config from "./config/index.js";

const startServer = () => {
  try {
    app.listen(config.port, () => {
      console.log(`Server is running successfully on port ${config.port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

startServer();
