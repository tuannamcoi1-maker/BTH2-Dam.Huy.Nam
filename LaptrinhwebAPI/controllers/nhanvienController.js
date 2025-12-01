import { nhanvienRepo } from "../repositories/nhanvien.js";

export const getNhanViens = async (req, res) => {
  try {
    const nhanviens = await nhanvienRepo.getNhanViens();    
    res.json(nhanviens);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  Lấy người dùng theo maNV
export const getNhanVienByMaNV = async (req, res) => {
    // Phải dùng req.params.MaNV vì route là /nhanviens/:MaNV
    const maNV = req.params.MaNV; 
    try {
        const nhanviensAll = await nhanvienRepo.getNhanViens();
        // So sánh maNV (lưu ý database có thể trả về MaNV hoặc maNV tùy cấu hình)
        const nhanvien = nhanviensAll.find(nv => nv.MaNV == maNV || nv.maNV == maNV);
        
        if (nhanvien) {
            res.json(nhanvien);
        } else {
            res.status(404).json({ message: "NhanVien not found" });
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Thêm Nhân viên mới (POST)
export const createNhanVien = async (req, res) => {
    try {
        const newNhanVien = req.body;
        
        // Kiểm tra cả trường hợp viết hoa hoặc viết thường để tránh lỗi
        const maNVCheck = newNhanVien.MaNV || newNhanVien.maNV;

        if (!maNVCheck) {
            return res.status(400).json({ message: "MaNV is required" });
        }
        
        // Gọi repo
        const result = await nhanvienRepo.createNhanVien(newNhanVien);
        
        res.status(201).json({ 
            message: "NhanVien created successfully",
            nhanvien: newNhanVien
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Cập nhật Nhân viên (PUT)
export const updateNhanVien = async (req, res) => {
    try {
        // Lấy MaNV từ URL
        const maNV = req.params.MaNV;
        const updatedData = req.body;

        const result = await nhanvienRepo.updateNhanVien(maNV, updatedData);

        // check result (MySQL trả về array hoặc object tùy driver, ở repo ta đã destructure [result])
        if (result && result.affectedRows === 0) {
            return res.status(404).json({ message: "NhanVien not found or no changes made" });
        }
        
        res.json({ 
            message: `NhanVien with MaNV ${maNV} updated successfully`,
            nhanvien: updatedData
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Xóa Nhân viên (DELETE)
export const deleteNhanVien = async (req, res) => {
    try {
        const maNV = req.params.MaNV;
        const result = await nhanvienRepo.deleteNhanVien(maNV);

        if (result && result.affectedRows === 0) {
            return res.status(404).json({ message: "NhanVien not found" });
        }
        
        res.json({ message: `NhanVien with MaNV ${maNV} deleted successfully` });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};