// File: controllers/sachController.js

import { sachRepo } from "../repositories/sach.js";

// 1. GET /api/sachs (Lấy tất cả Sách)
export const getSachs = async (req, res) => {
    try {
        const saches = await sachRepo.getAllSachs();
        res.json(saches);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 2. GET /api/sachs/:MASH (Lấy Sách theo MASH)
export const getSachByMASH = async (req, res) => {
    const MASH = req.params.MASH; 
    try {
        const sach = await sachRepo.getSachByMASH(MASH);
        
        if (sach) {
            res.json(sach);
        } else {
            res.status(404).json({ message: "Sach not found" });
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 3. POST /api/sachs (Thêm Sách mới)
export const createSach = async (req, res) => {
    try {
        const newSach = req.body;
        
        const MASHCheck = newSach.MASH || newSach.mash;

        if (!MASHCheck) {
            return res.status(400).json({ message: "MASH is required" });
        }
        
        const result = await sachRepo.createSach(newSach);
        
        res.status(201).json({ 
            message: "Sach created successfully",
            sach: newSach
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 4. PUT /api/sachs/:MASH (Cập nhật Sách)
export const updateSach = async (req, res) => {
    try {
        const MASH = req.params.MASH;
        const updatedData = req.body;

        const result = await sachRepo.updateSach(MASH, updatedData);

        if (result && result.affectedRows === 0) {
            return res.status(404).json({ message: "Sach not found or no changes made" });
        }
        
        res.json({ 
            message: `Sach with MASH ${MASH} updated successfully`,
            sach: updatedData
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 5. DELETE /api/sachs/:MASH (Xóa Sách)
export const deleteSach = async (req, res) => {
    try {
        const MASH = req.params.MASH;
        const result = await sachRepo.deleteSach(MASH);

        if (result && result.affectedRows === 0) {
            return res.status(404).json({ message: "Sach not found" });
        }
        
        res.json({ message: `Sach with MASH ${MASH} deleted successfully` });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


