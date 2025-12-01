import Branch from "../models/Branch.js";

export const getAllBranches = async (req, res) => {
  try {
    const data = await Branch.findAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
