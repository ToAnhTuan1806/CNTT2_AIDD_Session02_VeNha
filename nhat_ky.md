# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | c10bba0 | Hỏi trước (Manual) | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm filterByStatus ở src/filters.js; 3/3 test phần A và 4 test cũ qua; thử node -e với ' Done ' ra T3, không truyền status trả mảng mới đủ 6 việc, done:'false' và 1 đều tính là chưa xong |
| 2 | B | b4efefd | Hỏi trước (Manual) | src/report.js | tests 14, pass 9, fail 5 | Giữ | Diff chỉ sửa src/report.js, dùng todayLocal(now) từ src/filters.js; 2/2 test phần B qua; thử node -e lúc 00:30 ngày 08/12 ra { Nam: 2, Linh: 1, 'Chưa giao': 1 }, now không hợp lệ ném đúng lỗi 'Thời điểm không hợp lệ' |
| 3 | C | d6f8c30 | Hỏi trước (Manual) | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | Diff chỉ sửa thân hàm renameTask ở src/tasks.js; 3/3 test phần C qua; thử node -e với tiêu đề toàn dấu cách, chuỗi 61 ký tự và mã T9 đều ném đúng thông báo lỗi, danh sách gốc không đổi |
| - | D | d1dc487 | Không dùng agent | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | Tự viết renderTabs ở src/tabs.js; 14/14 test qua; thử node -e với 'ACTIVE', ' Done ', null và dữ liệu done:'false' đều hiển thị đúng định dạng và không đổi danh sách gốc |

## Yêu cầu đã gửi

### Lượt 1
Làm Phần A trong `src/filters.js`: cài đặt hàm `filterByStatus(tasks, status)`.
- Một việc đã xong khi và chỉ khi `done === true`; các giá trị khác (`false`, thiếu `done`, `'false'`, `1`) là chưa xong.
- `status` bỏ khoảng trắng hai đầu, không phân biệt hoa thường (`'all'` trả mọi việc, `'active'` trả việc chưa xong, `'done'` trả việc đã xong).
- Giá trị khác (kể cả không truyền, `null`, số) trả mọi việc, không báo lỗi.
- Luôn trả mảng mới, giữ thứ tự, không sửa danh sách hay việc đầu vào. Chỉ sửa `src/filters.js`.

### Lượt 2
Làm Phần B trong `src/report.js`: cài đặt hàm `countOverdueByAssignee(tasks, now)`.
- Trả đối tượng có khóa là tên người phụ trách (đã trim; trống/null/thiếu ghi `'Chưa giao'`), giá trị là số việc quá hạn; chỉ gồm người có ít nhất 1 việc quá hạn, không ai thì trả `{}`.
- Việc quá hạn là việc chưa xong (`done !== true`) có `due` (`YYYY-MM-DD`) trước ngày của `now` theo giờ máy; đúng ngày hôm nay hoặc hạn trống (`null`, rỗng, thiếu `due`) không tính.
- Dùng đúng `now` truyền vào, đúng ở mọi múi giờ; `now` không hợp lệ thì ném `Error('Thời điểm không hợp lệ')`. Không sửa mảng gốc. Chỉ sửa `src/report.js`.

### Lượt 3
Làm Phần C trong `src/tasks.js`: cài đặt hàm `renameTask(list, id, newTitle)`.
- Trả danh sách mới trong đó việc có mã `id` mang tiêu đề mới đã trim; các trường khác và các việc khác giữ nguyên, không đổi danh sách gốc.
- Ném `Error` với đúng thông báo: `'Tiêu đề phải là chuỗi khác rỗng'` (nếu `newTitle` không phải chuỗi hoặc rỗng sau trim), `'Tiêu đề tối đa 60 ký tự'` (nếu dài > 60 ký tự sau trim), `'Không có việc ' + id` (nếu không tìm thấy `id`). Chỉ sửa `src/tasks.js`.
