import Content from "../models/content.js";

export const getContact = async (req, res) => {
  try {
    const data = await Content.findAll({ where: { section: "contact" } });
    res.json(data);
  } catch (err) {
    console.error("GET contact error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
