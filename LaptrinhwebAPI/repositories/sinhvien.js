// File: repositories/sinhvien.js

import { pool } from "../services/mysql.js";

export const sinhvienRepo = {
    // ----------------------------------------------------
    // CRUD Operations (Tương tự Sách)
    // ----------------------------------------------------
    getAllSinhViens: async () => {
        const db = await pool;
        const [result] = await db.query("SELECT * FROM SINHVIEN");
        return result;
    },
    // ... (createSinhVien, updateSinhVien, deleteSinhVien tương tự)

    // ----------------------------------------------------
    // Custom Search Methods (Theo Yêu cầu)
    // ----------------------------------------------------

    // 1. Sinh viên có địa chỉ chứa tham số DiaChi
    searchByDiaChi: async (diaChiKeyword) => {
        const db = await pool;
        const [result] = await db.execute(
            "SELECT * FROM SINHVIEN WHERE DiaChi LIKE ?",
            [`%${diaChiKeyword}%`]
        );
        return result;
    },

    // 2. Sinh viên có tên chứa tham số TenSV
    searchByTenSV: async (tenSVKeyword) => {
        const db = await pool;
        const [result] = await db.execute(
            "SELECT * FROM SINHVIEN WHERE TenSV LIKE ?",
            [`%${tenSVKeyword}%`]
        );
        return result;
    },

    // 3. Sinh viên trên 20 tuổi (Lưu ý: Dùng TIMESTAMPDIFF và hàm CURDATE() của MySQL)
    searchOver20: async () => {
        const db = await pool;
        const [result] = await db.query(
            // Dùng hàm DATEDIFF/TIMESTAMPDIFF để tính tuổi theo ngày sinh
            "SELECT *, TIMESTAMPDIFF(YEAR, NgaySinh, CURDATE()) AS Age FROM SINHVIEN HAVING Age >= 20"
        );
        return result;
    }
};