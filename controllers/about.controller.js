import Content from "../models/content.js";
import path from "path";
import fs from "fs";

// == GET ==
export const getAbout = async (req, res) => {
  try {
    const about = await Content.findAll({ where: { section: "about" } });
    res.json(about);
  } catch (err) {
    console.error("GET about error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// == POST ==
export const createAbout = async (req, res) => {
  try {
    const { title, content } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const newContent = await Content.create({
      section: "about",
      title,
      content,
      image: imagePath,
    });

    res.status(201).json(newContent);
  } catch (err) {
    console.error("POST about error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// == DELETE ==
export const deleteAbout = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Content.findByPk(id);
    if (!item) return res.status(404).json({ message: "Not found" });

    if (item.image) {
      const filePath = path.join("uploads", path.basename(item.image));
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await item.destroy();
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("DELETE about error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
