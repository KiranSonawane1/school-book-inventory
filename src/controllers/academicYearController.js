import AcademicYear from "../models/AcademicYear.js";

// Create Academic Year
export const createAcademicYear = async (req, res) => {
  try {
    const { year } = req.body;

    const existing = await AcademicYear.findOne({ year });
    if (existing) {
      return res.status(400).json({ message: "Academic year already exists" });
    }

    const newYear = await AcademicYear.create({ year });
    res.status(201).json({ message: "Academic year created", data: newYear });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get All Academic Years
export const getAcademicYears = async (req, res) => {
  try {
    const years = await AcademicYear.find().sort({ createdAt: -1 });
    res.json({ data: years });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get Academic Year by ID
export const getAcademicYearById = async (req, res) => {
  try {
    const year = await AcademicYear.findById(req.params.id);
    if (!year) {
      return res.status(404).json({ message: "Academic year not found" });
    }
    res.json({ data: year });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Update Academic Year
export const updateAcademicYear = async (req, res) => {
  try {
    const { year } = req.body;

    const updated = await AcademicYear.findByIdAndUpdate(
      req.params.id,
      { year },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Academic year not found" });
    }

    res.json({ message: "Academic year updated", data: updated });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Delete Academic Year
export const deleteAcademicYear = async (req, res) => {
  try {
    const deleted = await AcademicYear.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Academic year not found" });
    }

    res.json({ message: "Academic year deleted" });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
