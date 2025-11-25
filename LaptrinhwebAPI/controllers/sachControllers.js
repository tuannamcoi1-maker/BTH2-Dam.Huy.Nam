// File: controllers/sachController.js

import { sachRepo } from "../repositories/sach.js";

// Lấy tất cả Sách
export const getSachs = async (req, res) => {
    try {
        const saches = await sachRepo.getAllSachs();
        res.json(saches);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const searchByTenSach = async (req, res) => {
    try {
        const keyword = req.query.keyword;
        if (!keyword) return res.status(400).json({ message: "Missing keyword parameter" });
        
        const saches = await sachRepo.searchByTenSach(keyword);
        res.json(saches);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET /api/sachs/search/tacgia?name=...
export const searchByTacGia = async (req, res) => {
    try {
        const name = req.query.name;
        if (!name) return res.status(400).json({ message: "Missing name parameter" });
        
        const saches = await sachRepo.searchByTacGia(name);
        res.json(saches);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET /api/sachs/search/nxb?name=...
export const searchByNhaXB = async (req, res) => {
    try {
        const name = req.query.name;
        if (!name) return res.status(400).json({ message: "Missing name parameter" });
        
        const saches = await sachRepo.searchByNhaXB(name);
        res.json(saches);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET /api/sachs/new
export const searchNewSachs = async (req, res) => {
    try {
        const saches = await sachRepo.searchNewSachs();
        res.json(saches);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};