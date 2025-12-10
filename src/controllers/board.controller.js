import Board from "../models/Board.js";


export const createBoard = async (req, res) => {
  try {
    const { name } = req.body;
    const board = await Board.create({ name });
    res.status(201).json(board);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


export const getBoards = async (req, res) => {
  try {
    const boards = await Board.find();
    res.status(200).json(boards);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


export const updateBoard = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const board = await Board.findByIdAndUpdate(id, { name }, { new: true });
    res.status(200).json(board);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


export const deleteBoard = async (req, res) => {
  try {
    const { id } = req.params;
    await Board.findByIdAndDelete(id);
    res.status(200).json({ message: "Board Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
