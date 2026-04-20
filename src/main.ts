import express from "express";
import dotenv from "dotenv";
// import connectDb from "./config/dbConnection";
import { errorHandler } from "./middleware/errorHandler";
// import { userRoutes } from "./routes";
import cors from "cors";
import { adminRoute } from "./modules/admin";
import { plansRoute } from "./modules/plans";
import {clientRoute} from "./modules/client";
import { subscriptionRoute } from "./modules/subscription";
// import subscriptionRoutes from './routes/subscription.routes';

dotenv.config();

// connectDb();

const app = express();
const PORT = process.env.PORT || 5000;
// seedCategory()
app.use(cors());
app.use(express.json());

app.use("/api/admin", adminRoute);
app.use("/api/admin/plans", plansRoute);
app.use("/api/admin/clients", clientRoute);
app.use("/api/admin/subscriptions", subscriptionRoute);


app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
