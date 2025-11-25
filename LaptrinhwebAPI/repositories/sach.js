// File: repositories/sach.js

import { pool } from "../services/mysql.js";

export const sachRepo = {
    // ----------------------------------------------------
    // CRUD Operations
    // ----------------------------------------------------
    getAllSachs: async () => {
        const db = await pool;
        const [result] = await db.query("SELECT * FROM SACH");
        return result;
    },

    createSach: async (sach) => {
        const db = await pool;
        const { MASH, TENSACH, TACGIA, NHAXB, NAMXB } = sach;
        const [result] = await db.execute(
            "INSERT INTO SACH (MASH, TENSACH, TACGIA, NHAXB, NAMXB) VALUES (?, ?, ?, ?, ?)",
            [MASH, TENSACH, TACGIA, NHAXB, NAMXB]
        );
        return result;
    },

    updateSach: async (MASH, sach) => {
        const db = await pool;
        const { TENSACH, TACGIA, NHAXB, NAMXB } = sach;
        const [result] = await db.execute(
            "UPDATE SACH SET TENSACH = ?, TACGIA = ?, NHAXB = ?, NAMXB = ? WHERE MASH = ?",
            [TENSACH, TACGIA, NHAXB, NAMXB, MASH]
        );
        return result;
    },

    deleteSach: async (MASH) => {
        const db = await pool;
        const [result] = await db.execute("DELETE FROM SACH WHERE MASH = ?", [MASH]);
        return result;
    },

    // ----------------------------------------------------
    // Custom Search Methods (Theo Yêu cầu)
    // ----------------------------------------------------

    // 1. Sách có tên chứa tham số TENSACH
    searchByTenSach: async (tenSachKeyword) => {
        const db = await pool;
        // Sử dụng LIKE để tìm kiếm chuỗi
        const [result] = await db.execute(
            "SELECT * FROM SACH WHERE TENSACH LIKE ?",
            [`%${tenSachKeyword}%`]
        );
        return result;
    },

    // 2. Sách có tên tác giả là TACGIA
    searchByTacGia: async (tacGiaName) => {
        const db = await pool;
        // Sử dụng = để tìm kiếm chính xác
        const [result] = await db.execute(
            "SELECT * FROM SACH WHERE TACGIA = ?",
            [tacGiaName]
        );
        return result;
    },

    // 3. Sách có tên NXB là NHAXB
    searchByNhaXB: async (nhaXBName) => {
        const db = await pool;
        const [result] = await db.execute(
            "SELECT * FROM SACH WHERE NHAXB = ?",
            [nhaXBName]
        );
        return result;
    },

    // 4. Sách mới (5 năm tính từ năm hiện tại)
    searchNewSachs: async () => {
        const db = await pool;
        // Tính năm 5 năm trước (Giả sử cột NAMXB là INT)
        const fiveYearsAgo = new Date().getFullYear() - 5;
        const [result] = await db.execute(
            "SELECT * FROM SACH WHERE NAMXB >= ?",
            [fiveYearsAgo]
        );
        return result;
    }
};