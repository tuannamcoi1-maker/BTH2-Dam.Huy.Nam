USE NodeAPI;

CREATE TABLE Users (
    id INT PRIMARY KEY,
    name NVARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20)
);

CREATE TABLE NHANVIEN(
	maNV varchar(30) PRIMARY KEY,
	TenNV nvarchar(50) NOT NULL,
	GioiTinh nvarchar(30) default N'Nam',
	NgaySinh date,
	email varchar(30),
	SDT char(30)
);

CREATE TABLE SACH (
MASH VARCHAR(30) PRIMARY KEY,
TENSACH NVARCHAR(100),
TACGIA NVARCHAR(100),
NHAXB NVARCHAR(100),
NAMXB int);

CREATE TABLE SINHVIEN(
	maSV varchar(30) PRIMARY KEY,
	TenSV nvarchar(50) NOT NULL,
	GioiTinh nvarchar(30) default N'Nam',
	DiaChi nvarchar(50),
	NgaySinh date
);

INSERT INTO Users (id, name, email, phone) VALUES
(1, N'Haleemah Redfern', 'Email1@mail.com', '01111111'),
(2, N'Aya Bostock', 'Email2@mail.com', '02222222'),
(3, N'Sohail Perez', 'Email3@mail.com', ''),
(4, N'Merryn Peck', 'Email4@mail.com', '04444444'),
(5, N'Cairon Reynolds', 'Email5@mail.com', '');

INSERT INTO SINHVIEN (maSV, TenSV, GioiTinh, DiaChi, NgaySinh) VALUES
('SV001', N'Nguyễn Văn An', N'Nam', N'Hà Nội', '2004-05-15'),
('SV002', N'Trần Thị Mai', N'Nữ', N'TP Hồ Chí Minh', '2003-11-20'),
('SV003', N'Lê Văn Bình', DEFAULT, N'Đà Nẵng', '2005-01-01'),
('SV004', N'Phạm Thu Trang', N'Nữ', N'Hải Phòng', '2002-07-28'),
('SV005', N'Hoàng Anh Tuấn', N'Nam', N'Thanh Hóa', '2001-03-10');

INSERT INTO SACH (MASH, TENSACH, TACGIA, NHAXB, NAMXB) VALUES
('S001', N'Lập trình Web căn bản', N'Nguyễn Văn A', N'Nhà xuất bản Khoa học', 2023),
('S002', N'Cấu trúc dữ liệu và giải thuật', N'Trần Thị B', N'Nhà xuất bản Giáo dục', 2021),
('S003', N'Kỹ thuật AI hiện đại', N'Lê Văn C', N'Nhà xuất bản Công nghệ', 2024),
('S004', N'Phân tích thiết kế hệ thống', N'Phạm Thị D', N'Nhà xuất bản Trẻ', 2019),
('S005', N'Cơ sở dữ liệu nâng cao', N'Hoàng Văn E', N'Nhà xuất bản Khoa học', 2025);

INSERT INTO NHANVIEN (maNV, TenNV, GioiTinh, NgaySinh, email, SDT) VALUES
('NV001', N'Nguyễn Văn A', N'Nam', '1990-05-15', 'nva@company.com', '0901234567'),
('NV002', N'Trần Thị B', N'Nữ', '1995-11-22', 'ttb@company.com', '0909876543'),
('NV003', N'Lê Văn C', N'Nam', '1988-01-30', 'lvc@company.com', '0912345678'),
('NV004', N'Phạm Thị D', N'Nữ', '2000-08-10', 'ptd@company.com', '0987654321'),
('NV005', N'Huỳnh Văn E', DEFAULT, '1993-03-03', 'hve@company.com', '0977889900');
