# graphicsPlayground - Three.js: Trình soạn thảo đồ họa, càng làm càng dui!

## Mô tả Lab 6

Dự án mở rộng từ Lab 5, xây dựng một trình soạn thảo 3D hoàn chỉnh sử dụng Three.js. Người dùng có thể thêm, chọn, biến đổi và xóa các đối tượng 3D (khối hộp, khối cầu, đèn điểm), tùy chỉnh thuộc tính hình học, vật liệu và ánh sáng theo thời gian thực thông qua giao diện đồ họa (GUI).

**Các tính năng chính:**

- **Quản lý đối tượng:**
  - Thêm khối hộp (`Box`), khối cầu (`Sphere`), đèn điểm (`PointLight`) với vị trí ngẫu nhiên.
  - Chọn đối tượng bằng chuột trái, bỏ chọn bằng phím `ESC`.
  - Khung viền vàng (`BoxHelper`) hiển thị đối tượng đang được chọn.
  - Xóa đối tượng khỏi scene.

- **Biến đổi hình học (Affine) cho Mesh:**
  - **Tịnh tiến:** thay đổi vị trí X, Y, Z.
  - **Tỉ lệ:** thay đổi kích thước theo từng trục X, Y, Z.
  - **Quay:** xoay quanh các trục X, Y, Z (hiển thị theo độ).

- **Hệ thống ánh sáng phong phú:**
  - **AmbientLight:** ánh sáng môi trường, cường độ có thể điều chỉnh.
  - **DirectionalLight:** ánh sáng mặt trời, hỗ trợ đổ bóng (`castShadow`), điều chỉnh vị trí, màu sắc, cường độ.
  - **RectAreaLight:** đèn panel hình chữ nhật, có thể điều chỉnh kích thước, màu sắc, cường độ và hiển thị helper.
  - **PointLight:** đèn điểm có thể thêm vào scene, điều chỉnh màu, cường độ, khoảng cách, hệ số phân rã; tự động tạo helper và bóng đèn đại diện.

- **Vật liệu & Texture (MeshStandardMaterial):**
  - **Material Presets:** 6 chất liệu được định nghĩa sẵn, có thể áp dụng nhanh cho mesh:
    - **Stone (Đá):** map noise xám, roughness cao.
    - **Metal (Kim loại):** map noise tối, metalness = 1, envMapIntensity cao.
    - **Fabric (Vải):** map caro đỏ/trắng, roughness rất cao.
    - **Dirt (Đất):** map noise nâu, roughness cao.
    - **Water (Nước):** map sóng xanh, roughness thấp, envMapIntensity cao.
    - **Glass (Thủy tinh):** trong suốt, roughness rất thấp, metalness nhẹ, depthWrite tắt.
  - Mỗi preset tự động sinh `map` (diffuse), `roughnessMap` và tận dụng `envMap` (môi trường phản chiếu) được tạo từ PMREMGenerator.
  - Có thể tùy chỉnh thêm: màu sắc, metalness, roughness, wireframe, đổ bóng.

- **Hiển thị Light Helpers:**
  - Toggle bật/tắt toàn bộ helper của đèn (Directional, RectArea, các PointLight) qua GUI.
  - Khi thêm PointLight, helper tự động được tạo và quản lý chung.

- **Môi trường:**
  - Sương mù (`Fog`) có thể bật/tắt, điều chỉnh màu và khoảng cách.
  - Mặt đất (`Ground Plane`) nhận bóng.
  - Lưới tham chiếu (`GridHelper`).
  - Environment map tự động sinh từ scene để hỗ trợ phản xạ trên vật liệu.

- **Điều khiển camera (OrbitControls):**
  - Xoay: giữ chuột trái và kéo.
  - Dịch chuyển: giữ chuột phải và kéo.
  - Phóng to/thu nhỏ: lăn chuột.
  - Các thông số camera (vị trí) có thể được điều chỉnh qua GUI (hiển thị trong folder Môi trường nếu cần).

- **Giao diện đồ họa (lil-gui):**
  - Folder "Môi trường (Environment)" quản lý sương mù, ánh sáng chung, hiển thị helper.
  - Folder "Thêm Vật thể" chứa các nút thêm Cube, Sphere, PointLight.
  - Folder "Chỉnh sửa: <loại đối tượng>" xuất hiện khi chọn một đối tượng, hiển thị đầy đủ các thuộc tính biến đổi, vật liệu và nút xóa.

## Hướng dẫn sử dụng

| Thao tác | Chức năng |
|----------|-----------|
| Click chuột trái vào vật thể | Chọn vật thể, hiển thị khung viền vàng và bảng chỉnh sửa |
| Click chuột trái vào khoảng trống | Bỏ chọn (tùy chọn, mặc định không bỏ chọn) |
| Phím `ESC` | Bỏ chọn vật thể hiện tại |
| Chuột trái kéo | Xoay camera |
| Chuột phải kéo | Dịch chuyển camera |
| Con lăn | Phóng to / thu nhỏ |
| GUI bên phải | Điều chỉnh môi trường, thêm vật thể, chỉnh sửa thuộc tính vật thể đã chọn |

## Yêu cầu hệ thống

- Trình duyệt hỗ trợ WebGL (Chrome, Firefox, Edge mới nhất).
- Kết nối Internet để tải các thư viện qua CDN (Three.js, lil-gui).

## Cài đặt và chạy

### Cách 1: Dùng Live Server (khuyến nghị)

1. Cài đặt Visual Studio Code và extension **Live Server**.
2. Mở thư mục dự án trong VS Code.
3. Nhấp chuột phải vào `index.html` → chọn **"Open with Live Server"**.

### Cách 2: Dùng Python HTTP Server

```bash
# Mở terminal tại thư mục dự án
python -m http.server 8000
# Sau đó truy cập http://localhost:8000
