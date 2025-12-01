import Content from "../models/content.js";

// === Бүх контент авах ===
export const getAllContents = async (req, res, next) => {
  try {
    const contents = await Content.findAll();
    res.json(contents);
  } catch (err) {
    console.error("❌ getAllContents error:", err);
    res.status(500).json({ message: err.message });
  }
};

// === Section-аар авах ===
export const getContentsBySection = async (req, res, next) => {
  try {
    const { section } = req.query;
    if (!section) {
      return res.status(400).json({ message: "Section parameter required" });
    }
    const contents = await Content.findAll({ where: { section } });
    res.json(contents);
  } catch (err) {
    console.error("❌ getContentsBySection error:", err);
    res.status(500).json({ message: err.message });
  }
};

// === Контент нэмэх ===
export const createContent = async (req, res, next) => {
  try {
    const { title, content, section } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const newContent = await Content.create({ title, content, section, image });
    res.json(newContent);
  } catch (err) {
    console.error("❌ createContent error:", err);
    res.status(500).json({ message: err.message });
  }
};

// === Контент засах ===
export const updateContent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, section } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    const existing = await Content.findByPk(id);
    if (!existing) {
      return res.status(404).json({ message: "Content not found" });
    }

    await existing.update({
      title,
      content,
      section,
      image: image ?? existing.image,
    });

    res.json(existing);
  } catch (err) {
    console.error("❌ updateContent error:", err);
    res.status(500).json({ message: err.message });
  }
};

// === Контент устгах ===
export const deleteContent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await Content.findByPk(id);
    if (!existing) {
      return res.status(404).json({ message: "Content not found" });
    }

    await existing.destroy();
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("❌ deleteContent error:", err);
    res.status(500).json({ message: err.message });
  }
};
