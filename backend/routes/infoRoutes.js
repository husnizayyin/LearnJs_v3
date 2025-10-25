import express from "express";

export default function infoRoutes(prisma) {
  const router = express.Router();

  // Create / Update (insert)
  router.post("/update", async (req, res) => {
    const { fullName, email, age, message, gender } = req.body;
    if (!fullName || !email || !age || !message || !gender) {
      return res.json({ message: "Please recheck your fields!" });
    }

    try {
      await prisma.updateInfo.create({
        data: { fullName, email, age: Number(age), message, gender },
      });
      res.json({ message: "Updated!" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Database error" });
    }
  });

  // Delete all
  router.delete("/delete", async (req, res) => {
    try {
      const result = await prisma.updateInfo.deleteMany();
      if (result.count === 0) return res.json({ message: "No Data" });
      res.json({ message: "Data Deleted" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error deleting data" });
    }
  });

  return router;
}
