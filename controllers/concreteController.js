import Content from "../models/content.js";

export const getConcrete = async (req, res) => {
  try {
    const data = await Content.findAll({ where: { section: "concrete" } });
    res.json(data);
  } catch (err) {
    console.error("GET concrete error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createConcrete = async (req, res) => {
  try {
    const { title, content } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;
    const item = await Content.create({
      section: "concrete",
      title,
      content,
      image: imagePath,
    });
    res.status(201).json(item);
  } catch (err) {
    console.error("POST concrete error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
