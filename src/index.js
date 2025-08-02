import dotenv from "dotenv";
import connectDB from "./db/datsbase.js";
import { app } from "./app.js";

dotenv.config({
  path: "./env",
});

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`App is listening on Port ${process.env.PORT} 😂😇😅`);
    });
  })
  .catch((error) => {
    console.log(`Mongodb Connection failed${error} 😭😢`);
  });

export default app;
