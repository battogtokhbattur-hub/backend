import Card from "../models/card.js";

export const getAllCards = async (req, res) => {
  try {
    const data = await Card.findAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
