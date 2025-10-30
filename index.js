import express from "express";
import HelloRoutes from "./routes/hello.routes.js";
import AdminRoutes from "./routes/admin.routes.js";
import ClientRoutes from "./routes/client.routes.js";

const app = express();
const PORT = 3000;

const helloRoutes = new HelloRoutes().router;
app.use("/hello", helloRoutes);

const adminRoutes = new AdminRoutes().router;
app.use("/admin", adminRoutes);

const clientRoutes = new ClientRoutes().router;
app.use("/client", clientRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});