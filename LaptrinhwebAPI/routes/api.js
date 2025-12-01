import express from "express";
import { getUsers, getUserById } from "../controllers/userController.js";
import { 
    getNhanViens, 
    getNhanVienByMaNV,
    createNhanVien,    
    updateNhanVien,    
    deleteNhanVien    
} from "../controllers/nhanvienController.js";
import { 
    getSachs, 
    getSachByMASH,
    createSach,
    updateSach,
    deleteSach,
    // (Nếu bạn muốn giữ lại các hàm tìm kiếm cũ, hãy import chúng ở đây)
} from "../controllers/sachControllers.js";
import { 
    getSinhViens, 
    getSinhVienByMASV, 
    createSinhVien,   
    updateSinhVien,   
    deleteSinhVien,   
} from "../controllers/sinhvienController.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Welcome to API route" });
});

// -----------------------users---------------------------
// Route: GET /api/users
router.get("/users", getUsers);
// lay danh sach nguoi dung theo id
router.get("/users/:id", getUserById);


// -----------------------nhanviens---------------------------
// Route: GET /api/nhanviens
router.get("/nhanviens", getNhanViens);
// Route: POST /api/nhanviens (Thêm mới)
router.post("/nhanviens", createNhanVien);
// Route: GET /api/nhanviens/:MaNV (Lấy theo MaNV)
router.get("/nhanviens/:MaNV", getNhanVienByMaNV);
// Route: PUT /api/nhanviens/:MaNV (Cập nhật)
router.put("/nhanviens/:MaNV", updateNhanVien);
// Route: DELETE /api/nhanviens/:MaNV (Xóa)
router.delete("/nhanviens/:MaNV", deleteNhanVien);


/// ----------------------- Sách Routes (NEW CRUD) ---------------------------
// 1. GET /api/sachs (Lấy tất cả)
router.get("/sachs", getSachs);

// 2. POST /api/sachs (Thêm mới)
router.post("/sachs", createSach);

// 3. GET /api/sachs/:MASH (Lấy theo MASH)
router.get("/sachs/:MASH", getSachByMASH);

// 4. PUT /api/sachs/:MASH (Cập nhật)
router.put("/sachs/:MASH", updateSach);

// 5. DELETE /api/sachs/:MASH (Xóa)
router.delete("/sachs/:MASH", deleteSach);


// ----------------------- Sinh Viên Routes (NEW CRUD + SEARCH) ---------------------------

// 1. GET /api/sinhviens (Lấy tất cả)
router.get("/sinhviens", getSinhViens);

// 2. POST /api/sinhviens (Thêm mới)
router.post("/sinhviens", createSinhVien);

// 3. GET /api/sinhviens/:MASV (Lấy theo MASV)
router.get("/sinhviens/:MASV", getSinhVienByMASV);

// 4. PUT /api/sinhviens/:MASV (Cập nhật)
router.put("/sinhviens/:MASV", updateSinhVien);

// 5. DELETE /api/sinhviens/:MASV (Xóa)
router.delete("/sinhviens/:MASV", deleteSinhVien);

export default router;