import { pool } from "../services/mysql.js";

export const nhanvienRepo = {
    getNhanViens: async () => {
        const db = await pool;
        const [result] = await db.query("SELECT * FROM nhanvien");
        return result;
    },

    // Thêm các trường GioiTinh, NgaySinh, email, SDT
    createNhanVien: async (data) => {
        const db = await pool;
        // Đảm bảo tên biến khớp với JSON từ Postman (maNV vs MaNV)
        const { maNV, TenNV, GioiTinh, NgaySinh, email, SDT } = data;
        
        // Bạn cần chắc chắn tên cột trong Database MySQL khớp với câu lệnh dưới đây
        const [result] = await db.execute(
            "INSERT INTO nhanvien (MaNV, TenNV, GioiTinh, NgaySinh, email, SDT) VALUES (?, ?, ?, ?, ?, ?)",
            [maNV, TenNV, GioiTinh, NgaySinh, email, SDT]
        );
        return result;
    },

    // Cập nhật đúng các trường đang gửi từ Postman
    updateNhanVien: async (maNV, data) => {
        const db = await pool;
        const { TenNV, GioiTinh, NgaySinh, email, SDT } = data;
        
        const [result] = await db.execute(
            "UPDATE nhanvien SET TenNV = ?, GioiTinh = ?, NgaySinh = ?, email = ?, SDT = ? WHERE MaNV = ?",
            [TenNV, GioiTinh, NgaySinh, email, SDT, maNV]
        );
        return result;
    },

    deleteNhanVien: async (maNV) => {
        const db = await pool;
        const [result] = await db.execute(
            "DELETE FROM nhanvien WHERE MaNV = ?",
            [maNV]
        );
        return result;
    }
};