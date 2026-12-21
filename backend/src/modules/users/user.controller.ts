import { Request, Response } from "express";
import User from "../../db/schema/users.schema";

const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.body.id;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "User ID is required",
      });
      return;
    }

    const user = await User.findById(id);

    if (!user) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
      return;
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    console.error(error);
    res.status(400).json({ success: false, message: "Error" });
  }
};

export default { getProfile };
