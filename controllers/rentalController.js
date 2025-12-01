import Content from "../models/content.js";

export const getRental = async (req, res) => {
  try {
    const data = await Content.findAll({ where: { section: "rental" } });
    res.json(data);
  } catch (err) {
    console.error("GET rental error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
