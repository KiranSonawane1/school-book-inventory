import Medium from "../models/Medium.js";

export const createMedium = async (req, res) => {
  try {
    const { name } = req.body;
    const medium = await Medium.create({ name });
    res.status(201).json(medium);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getMediums = async (req, res) => {
  try {
    const mediums = await Medium.find();
    res.status(200).json(mediums);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const updateMedium = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const medium = await Medium.findByIdAndUpdate(id, { name }, { new: true });
    res.status(200).json(medium);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const deleteMedium = async (req, res) => {
  try {
    const { id } = req.params;
    await Medium.findByIdAndDelete(id);
    res.status(200).json({ message: "Medium Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
