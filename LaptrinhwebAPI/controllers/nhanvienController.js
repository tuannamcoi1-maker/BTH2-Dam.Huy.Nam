import { nhanvienRepo } from "../repositories/nhanvien.js";
export const getNhanViens = async (req, res) => {
  try {
    const nhanviens = await nhanvienRepo.getNhanViens();    
    res.json(nhanviens);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//lay  nguoi dung theo maNV 
export const getNhanVienByMaNV = async (req, res) => {
  const maNV = req.query.maNV;
    try {
        const nhanvien = await nhanvienRepo.getNhanViens();
        const nhanviens = nhanvien.find(nv => nv.MaNV == maNV);
        if (nhanvien) {
            res.json(nhanviens);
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
        // Kiểm tra MaNV cần thiết
        if (!newNhanVien.MaNV) {
            return res.status(400).json({ message: "MaNV is required" });
        }
        
        const [result] = await nhanvienRepo.createNhanVien(newNhanVien);
        // Trả về kết quả và ID của row mới được thêm
        res.status(201).json({ 
            message: "NhanVien created successfully",
            insertId: [result].insertId,
            nhanvien: newNhanVien
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Cập nhật Nhân viên (PUT)
export const updateNhanVien = async (req, res) => {
    try {
        const maNV = req.params.MaNV;
        const updatedData = req.body;

        const [result] = await nhanvienRepo.updateNhanVien(maNV, updatedData);

        if (result.affectedRows === 0) {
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
        const [result] = await nhanvienRepo.deleteNhanVien(maNV);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "NhanVien not found" });
        }
        
        res.json({ message: `NhanVien with MaNV ${maNV} deleted successfully` });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};