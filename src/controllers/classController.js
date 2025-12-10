import ClassModel from "../models/Class.js";

// Create Class
export const createClass = async (req, res) => {
  try {
    const { name } = req.body;

    const existing = await ClassModel.findOne({ name });
    if (existing) {
      return res.status(400).json({ message: "Class already exists" });
    }

    const newClass = await ClassModel.create({ name });
    res.status(201).json({ message: "Class created", data: newClass });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get All Classes
export const getClasses = async (req, res) => {
  try {
    const classes = await ClassModel.find().sort({ createdAt: -1 });
    res.json({ data: classes });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get Single Class By ID
export const getClassById = async (req, res) => {
  try {
    const cls = await ClassModel.findById(req.params.id);
    if (!cls) {
      return res.status(404).json({ message: "Class not found" });
    }
    res.json({ data: cls });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Update Class
export const updateClass = async (req, res) => {
  try {
    const { name } = req.body;

    const updated = await ClassModel.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.json({ message: "Class updated", data: updated });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Delete Class
export const deleteClass = async (req, res) => {
  try {
    const deleted = await ClassModel.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.json({ message: "Class deleted" });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
