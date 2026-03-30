import cors from "cors";
import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_request, response) => {
  response.json({
    success: true,
    message: "Luxe Aura Salon backend is running."
  });
});

app.get("/api/services", (_request, response) => {
  response.json({
    success: true,
    services: [
      "Hair Cut & Styling",
      "Hair Spa & Smoothening",
      "Facials & Skin Care",
      "Manicure & Pedicure",
      "Bridal & Party Makeup",
      "Beard Grooming & Shaving"
    ]
  });
});

app.listen(port, () => {
  console.log(`Salon backend server running on port ${port}`);
});
