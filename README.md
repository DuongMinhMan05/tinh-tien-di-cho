# Bán Trái Cây (Tính tiền theo kg)

Trang web đơn giản giúp:
- Thêm / cập nhật trái cây với giá theo kg (VND)
- Xóa trái cây khỏi danh sách
- Tính tiền theo số kg nhập (hỗ trợ số thập phân)
- Lưu danh sách trái cây tự động bằng localStorage
- Giao diện đẹp, responsive (mobile & desktop)
- Thông báo (toast) khi thêm, cập nhật, xóa, tính tiền

## Cấu trúc
- index.html: Giao diện chính
- style.css: Giao diện + responsive + hiệu ứng
- script.js: Logic thêm / xóa / cập nhật / tính tiền / lưu trữ

## Cách dùng
1. Mở file index.html trong trình duyệt
2. Nhập tên trái cây (VD: Ổi) và giá / kg (VD: 10000) → bấm "Thêm / Cập nhật"
3. Chọn trái cây ở phần "Tính tiền", nhập số kg (VD: 0.25) → bấm "Tính tiền"
4. Xóa trái cây bằng nút "Xóa" trong bảng

## Quy tắc
- Cập nhật: Nếu tên nhập trùng (không phân biệt hoa thường) → thay đổi giá
- Định dạng giá: Làm tròn về số nguyên VND hiển thị
- Trọng lượng: Cho phép số thập phân (step 0.01)

## Tùy chỉnh
- Thay đổi màu sắc: Sửa biến trong :root ở style.css
- Tắt toast: Có thể comment hàm showToast trong script.js
- Xóa dữ liệu: Vào DevTools → Application → Local Storage → Xóa key 'fruits'

## Mở rộng gợi ý
- Thêm đơn vị khác (gram → tự quy đổi kg)
- Export danh sách ra JSON
- Thêm tìm kiếm / lọc trái cây
- Thêm biểu đồ giá (Chart.js)

## Yêu cầu trình duyệt
Hoạt động tốt trên Chrome, Edge, Firefox, Safari hiện đại.

## Góp ý
Có thể chỉnh sửa tự do phục vụ học tập và thực hành.
