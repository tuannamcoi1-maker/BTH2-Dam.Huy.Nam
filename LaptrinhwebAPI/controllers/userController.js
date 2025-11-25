import { userRepo } from "../repositories/user.js";

export const getUsers = async (req, res) => {
  try {
    const users = await userRepo.getUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//lay  nguoi dung theo id  
export const getUserById = async (req, res) => {
  const id = req.params.id; 
  try {
    const users = await userRepo.getUsers();
    const user = users.find(u => u.id == id);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: "User not found" });
    } 
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

