// File: controllers/sinhvienController.js

import { sinhvienRepo } from "../repositories/sinhvien.js";

// 1. GET /api/sinhviens (Lấy tất cả Sinh Viên)
export const getSinhViens = async (req, res) => {
    try {
        const sinhviens = await sinhvienRepo.getAllSinhViens();
        res.json(sinhviens);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// NEW: 2. GET /api/sinhviens/:MASV (Lấy Sinh Viên theo MASV)
export const getSinhVienByMASV = async (req, res) => {
    const MASV = req.params.MASV; 
    try {
        const sinhvien = await sinhvienRepo.getSinhVienByMASV(MASV);
        
        if (sinhvien) {
            res.json(sinhvien);
        } else {
            res.status(404).json({ message: "SinhVien not found" });
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// NEW: 3. POST /api/sinhviens (Thêm Sinh Viên mới)
export const createSinhVien = async (req, res) => {
    try {
        const newSinhVien = req.body;
        const MASVCheck = newSinhVien.MASV || newSinhVien.masv;

        if (!MASVCheck) {
            return res.status(400).json({ message: "MASV is required" });
        }
        
        const result = await sinhvienRepo.createSinhVien(newSinhVien);
        
        res.status(201).json({ 
            message: "SinhVien created successfully",
            sinhvien: newSinhVien
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// NEW: 4. PUT /api/sinhviens/:MASV (Cập nhật Sinh Viên)
export const updateSinhVien = async (req, res) => {
    try {
        const MASV = req.params.MASV;
        const updatedData = req.body;

        const result = await sinhvienRepo.updateSinhVien(MASV, updatedData);

        if (result && result.affectedRows === 0) {
            return res.status(404).json({ message: "SinhVien not found or no changes made" });
        }
        
        res.json({ 
            message: `SinhVien with MASV ${MASV} updated successfully`,
            sinhvien: updatedData
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// NEW: 5. DELETE /api/sinhviens/:MASV (Xóa Sinh Viên)
export const deleteSinhVien = async (req, res) => {
    try {
        const MASV = req.params.MASV;
        const result = await sinhvienRepo.deleteSinhVien(MASV);

        if (result && result.affectedRows === 0) {
            return res.status(404).json({ message: "SinhVien not found" });
        }
        
        res.json({ message: `SinhVien with MASV ${MASV} deleted successfully` });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

