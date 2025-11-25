
import { pool } from "../services/mysql.js";
export const nhanvienRepo = {
    getNhanViens:  async () => {
        const db = await pool;
        const [result] = await db.query("SELECT * FROM nhanvien");
        return result;
    },
    // Phương thức Thêm Nhân viên mới
    createNhanVien: async (nhanvien) => {
        const db = await pool;
        const { MaNV, TenNV, ChucVu, Luong } = nhanvien;
        const [result] = await db.execute(
            "INSERT INTO nhanvien (MaNV, TenNV, ChucVu, Luong) VALUES (?, ?, ?, ?)",
            [MaNV, TenNV, ChucVu, Luong]
        );
        return result;
    },

    // Phương thức Cập nhật Nhân viên
    // Sẽ cập nhật theo MaNV
    updateNhanVien: async (MaNV, nhanvien) => {
        const db = await pool;
        const { TenNV, ChucVu, Luong } = nhanvien;
        const [result] = await db.execute(
            "UPDATE nhanvien SET TenNV = ?, ChucVu = ?, Luong = ? WHERE MaNV = ?",
            [TenNV, ChucVu, Luong, MaNV]
        );
        return result;
    },

    // Phương thức Xóa Nhân viên theo MaNV
    deleteNhanVien: async (MaNV) => {
        const db = await pool;
        const [result] = await db.execute(
            "DELETE FROM nhanvien WHERE MaNV = ?",
            [MaNV]
        );
        return result;
    }
};
