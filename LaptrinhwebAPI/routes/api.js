import express from "express";
import { getUsers, getUserById } from "../controllers/userController.js";
import { 
    getNhanViens, 
    getNhanVienByMaNV,
    createNhanVien,    
    updateNhanVien,    
    deleteNhanVien    
} from "../controllers/nhanvienController.js";
import * as sachController from "../controllers/sachControllers.js";
import * as sinhvienController from "../controllers/sinhvienController.js"; 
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


// ----------------------- Sách Routes ---------------------------
router.get("/sachs", sachController.getSachs);
// POST, PUT, DELETE cho CRUD sách...

// Routes Tìm kiếm Sách
router.get("/sachs/search/tensach", sachController.searchByTenSach); // /api/sachs/search/tensach?keyword=...
router.get("/sachs/search/tacgia", sachController.searchByTacGia);   // /api/sachs/search/tacgia?name=...
router.get("/sachs/search/nxb", sachController.searchByNhaXB);       // /api/sachs/search/nxb?name=...
router.get("/sachs/new", sachController.searchNewSachs);             // /api/sachs/new

// ----------------------- Sinh Viên Routes ---------------------------
router.get("/sinhviens", sinhvienController.getSinhViens);
// POST, PUT, DELETE cho CRUD sinh viên...

// Routes Tìm kiếm Sinh Viên
router.get("/sinhviens/search/diachi", sinhvienController.searchByDiaChi); // /api/sinhviens/search/diachi?keyword=...
router.get("/sinhviens/search/tensv", sinhvienController.searchByTenSV);   // /api/sinhviens/search/tensv?keyword=...
router.get("/sinhviens/over20", sinhvienController.searchOver20);          // /api/sinhviens/over20

export default router;