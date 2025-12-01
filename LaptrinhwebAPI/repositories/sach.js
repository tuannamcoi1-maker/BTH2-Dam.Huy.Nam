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

    // NEW: Lấy sách theo Mã Sách (MASH)
    getSachByMASH: async (MASH) => {
        const db = await pool;
        const [result] = await db.query("SELECT * FROM SACH WHERE MASH = ?", [MASH]);
        // Trả về cuốn sách đầu tiên tìm thấy (nếu có)
        return result[0]; 
    },

    createSach: async (sach) => {
        // ... (Giữ nguyên code tạo sách)
        const db = await pool;
        const { MASH, TENSACH, TACGIA, NHAXB, NAMXB } = sach;
        const [result] = await db.execute(
            "INSERT INTO SACH (MASH, TENSACH, TACGIA, NHAXB, NAMXB) VALUES (?, ?, ?, ?, ?)",
            [MASH, TENSACH, TACGIA, NHAXB, NAMXB]
        );
        return result;
    },

    updateSach: async (MASH, sach) => {
        // ... (Giữ nguyên code cập nhật sách)
        const db = await pool;
        const { TENSACH, TACGIA, NHAXB, NAMXB } = sach;
        const [result] = await db.execute(
            "UPDATE SACH SET TENSACH = ?, TACGIA = ?, NHAXB = ?, NAMXB = ? WHERE MASH = ?",
            [TENSACH, TACGIA, NHAXB, NAMXB, MASH]
        );
        return result;
    },

    deleteSach: async (MASH) => {
        // ... (Giữ nguyên code xóa sách)
        const db = await pool;
        const [result] = await db.execute("DELETE FROM SACH WHERE MASH = ?", [MASH]);
        return result;
    },

    // ----------------------------------------------------
    // Custom Search Methods (Tạm thời bỏ qua/xóa để chuẩn hóa CRUD)
    // ----------------------------------------------------
    // Bạn có thể xóa hoặc giữ lại 4 hàm searchByTenSach, searchByTacGia, searchByNhaXB, searchNewSachs
    // Tùy thuộc vào việc bạn có muốn giữ các chức năng tìm kiếm đó không.
};