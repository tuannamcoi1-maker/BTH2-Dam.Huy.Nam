
import { pool } from "../services/mysql.js";

export const sinhvienRepo = {
    // ----------------------------------------------------
    // CRUD Operations (Cập nhật đầy đủ)
    // ----------------------------------------------------
    getAllSinhViens: async () => {
        const db = await pool;
        const [result] = await db.query("SELECT * FROM SINHVIEN");
        return result;
    },

    // NEW: Lấy Sinh Viên theo Mã Sinh Viên (MASV)
    getSinhVienByMASV: async (MASV) => {
        const db = await pool;
        const [result] = await db.query("SELECT * FROM SINHVIEN WHERE MASV = ?", [MASV]);
        return result[0]; 
    },

    // NEW: Thêm Sinh Viên (POST)
    createSinhVien: async (sinhvien) => {
        const db = await pool;
        const { MASV, TenSV, NgaySinh, DiaChi, GioiTinh } = sinhvien;
        const [result] = await db.execute(
            "INSERT INTO SINHVIEN (MASV, TenSV, NgaySinh, DiaChi, GioiTinh) VALUES (?, ?, ?, ?, ?)",
            [MASV, TenSV, NgaySinh, DiaChi, GioiTinh]
        );
        return result;
    },

    // NEW: Cập nhật Sinh Viên (PUT)
    updateSinhVien: async (MASV, sinhvien) => {
        const db = await pool;
        const { TenSV, NgaySinh, DiaChi, GioiTinh } = sinhvien;
        const [result] = await db.execute(
            "UPDATE SINHVIEN SET TenSV = ?, NgaySinh = ?, DiaChi = ?, GioiTinh = ? WHERE MASV = ?",
            [TenSV, NgaySinh, DiaChi, GioiTinh, MASV]
        );
        return result;
    },

    // NEW: Xóa Sinh Viên (DELETE)
    deleteSinhVien: async (MASV) => {
        const db = await pool;
        const [result] = await db.execute("DELETE FROM SINHVIEN WHERE MASV = ?", [MASV]);
        return result;
    }
};

