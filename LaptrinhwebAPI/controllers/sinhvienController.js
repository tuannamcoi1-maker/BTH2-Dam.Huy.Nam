// File: controllers/sinhvienController.js

import { sinhvienRepo } from "../repositories/sinhvien.js";

// Lấy tất cả Sinh Viên
export const getSinhViens = async (req, res) => {
    try {
        const sinhviens = await sinhvienRepo.getAllSinhViens();
        res.json(sinhviens);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ... (createSinhVien, updateSinhVien, deleteSinhVien tương tự sachController)

// ----------------------------------------------------
// Custom Get Methods (Theo Yêu cầu)
// ----------------------------------------------------

// GET /api/sinhviens/search/diachi?keyword=...
export const searchByDiaChi = async (req, res) => {
    try {
        const keyword = req.query.keyword;
        if (!keyword) return res.status(400).json({ message: "Missing keyword parameter" });
        
        const sinhviens = await sinhvienRepo.searchByDiaChi(keyword);
        res.json(sinhviens);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET /api/sinhviens/search/tensv?keyword=...
export const searchByTenSV = async (req, res) => {
    try {
        const keyword = req.query.keyword;
        if (!keyword) return res.status(400).json({ message: "Missing keyword parameter" });
        
        const sinhviens = await sinhvienRepo.searchByTenSV(keyword);
        res.json(sinhviens);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET /api/sinhviens/over20
export const searchOver20 = async (req, res) => {
    try {
        const sinhviens = await sinhvienRepo.searchOver20();
        res.json(sinhviens);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};