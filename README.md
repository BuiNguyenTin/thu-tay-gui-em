# Thư tay gửi em

[Bảng 22 thiệp theo ngày gửi](#lich-thiep) có ba đường dẫn cho mỗi dịp. **Mở thiệp** là link để gửi cho người yêu. **Thư mục** là nơi tải ảnh và nhạc lên. **Sửa HTML** mở thẳng tệp cần chỉnh trên GitHub.

## Website mẫu để làm thiệp mới

[Mở thư viện bốn mẫu](https://buinguyentin.github.io/thu-tay-gui-em/mau/). Mỗi thư mục dưới đây là một website độc lập, có sẵn ảnh, lời nhắn và trình phát.

| Dịp | Kiểu media | Link xem | Tệp để sao chép |
|---|---|---|---|
| Sinh nhật | Spotify | [Mở mẫu](https://buinguyentin.github.io/thu-tay-gui-em/mau/sinh-nhat-spotify/) | [Thư mục mẫu](docs/mau/sinh-nhat-spotify/) |
| Giáng sinh | YouTube | [Mở mẫu](https://buinguyentin.github.io/thu-tay-gui-em/mau/giang-sinh-youtube/) | [Thư mục mẫu](docs/mau/giang-sinh-youtube/) |
| Ngày kỷ niệm | Video MP4 | [Mở mẫu](https://buinguyentin.github.io/thu-tay-gui-em/mau/ky-niem-video/) | [Thư mục mẫu](docs/mau/ky-niem-video/) |
| Trung thu | Nhạc MP3 hoặc M4A | [Mở mẫu](https://buinguyentin.github.io/thu-tay-gui-em/mau/trung-thu-nhac-rieng/) | [Thư mục mẫu](docs/mau/trung-thu-nhac-rieng/) |

Để tạo thiệp mới, sao chép toàn bộ thư mục của một mẫu vào một thư mục mới dưới `docs/`, ví dụ `docs/gui-em/`. Mở `index.html` và tìm `NỘI DUNG THƯ`, `THAY ẢNH`, `THAY MEDIA`. Với Spotify hoặc YouTube, thay mã bài hát hoặc video ở cả trình phát và liên kết bên dưới. Với MP4, MP3 hoặc M4A, đặt tệp vào cùng thư mục rồi sửa `src` cho khớp. Nhớ cập nhật ảnh bìa `poster` nếu đổi tên ảnh của mẫu video.

Sau khi lưu các tệp lên nhánh `main` và GitHub Pages triển khai xong, đường dẫn có dạng `https://buinguyentin.github.io/thu-tay-gui-em/gui-em/`, trong đó `gui-em` là tên thư mục bạn vừa tạo.

## Thay ảnh

1. Mở **Thư mục** của đúng ngày trong bảng. Các khung ảnh dùng tệp `anh-1.jpg`, `anh-2.jpg` hoặc `anh-3.jpg`. Chọn một tệp trên GitHub để xem ảnh mẫu và nhận ra khung muốn thay.
2. Xuất ảnh mới dưới dạng JPEG và đặt đúng tên tệp cần thay. Trong thư mục của thiệp, chọn **Add file → Upload files**, tải ảnh lên và chọn **Commit changes** trên nhánh `main`. Bạn có thể thay nhiều ảnh trong cùng lượt.
3. Để sửa mô tả ảnh cho người dùng trình đọc màn hình, chọn **Sửa HTML**, tìm `ẢNH 1` (hoặc số tương ứng), rồi sửa phần `alt` trong thẻ `<img>`. Nếu muốn dùng tên khác hoặc ảnh PNG, hãy tải ảnh lên với tên thật và sửa cả `src` cho khớp.

Ví dụ, trong [thư mục sinh nhật 2028](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/sinh-nhat-7c80bc), thay `anh-2.jpg` sẽ đổi ảnh ở khung thứ hai của riêng thiệp này. Ảnh tải vào kho này sẽ công khai.

## Thay nhạc

Mở **Sửa HTML** của thiệp rồi tìm `NHẠC NỀN`. Thiệp sinh nhật 2028 dùng thanh phát Spotify. Các thiệp còn lại dùng tệp âm thanh và nút **♫ Bật nhạc**.

### Đổi bài trên Spotify

1. Mở bài mới trên Spotify, chọn **Chia sẻ → Sao chép liên kết bài hát**.
2. Trong [mã thiệp sinh nhật 2028](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/sinh-nhat-7c80bc/index.html), tìm thẻ `<iframe>`. Ở thuộc tính `src`, giữ phần `https://open.spotify.com/embed/track/` và thay phần sau bằng mã bài mới. Mã bài là phần sau `/track/` trong link chia sẻ, kết thúc trước dấu `?` nếu có.
3. Đổi `title` thành tên bài và ca sĩ rồi bấm **Commit changes**. Spotify có thể phát bản nghe thử tùy phiên nghe.

Bài mẫu hiện tại là [Khúc hát mừng sinh nhật – Phan Đinh Tùng](https://open.spotify.com/track/5BBCG4TXdCrFSvMZKAmaHi). Địa chỉ nhúng tương ứng là `https://open.spotify.com/embed/track/5BBCG4TXdCrFSvMZKAmaHi`.

### Dùng tệp MP3 hoặc M4A riêng cho một thiệp

1. Trong **Thư mục** của thiệp, tải tệp nhạc bạn có quyền chia sẻ lên cùng chỗ với `index.html`, chẳng hạn `bai-hat-cua-minh.mp3`. Bấm **Commit changes**.
2. Trong **Sửa HTML**, tìm `NHẠC NỀN`. Nếu thiệp đang dùng thẻ `<audio>`, chỉ cần đổi giá trị `src` của thẻ thành `bai-hat-cua-minh.mp3`. Nút **♫ Bật nhạc** sẽ dùng bài vừa tải lên.
3. Nếu đang sửa **thiệp sinh nhật 2028**, thay toàn bộ khối từ `<iframe` đến hết `</iframe>` bằng đoạn bên dưới. Người xem sẽ có thanh phát âm thanh để bật, dừng và tua bài.

```html
<audio controls loop preload="none" aria-label="Nhạc nền sinh nhật"
       src="bai-hat-cua-minh.mp3"></audio>
```

Lưu thay đổi bằng **Commit changes**. Tên trong `src` phải khớp tên tệp đã tải, kể cả chữ hoa và chữ thường.

## Kiểm tra trước khi gửi

Xem lần cập nhật mới nhất trong [GitHub Actions](https://github.com/BuiNguyenTin/thu-tay-gui-em/actions). Khi tác vụ **pages build and deployment** báo thành công, chọn **Mở thiệp** trong bảng bên dưới, thử mở thư và bấm phát nhạc. Nếu máy vẫn hiện ảnh cũ, hãy tải lại trang hoặc mở link trong cửa sổ riêng tư.

<a id="lich-thiep"></a>

## Lịch thiệp và đường dẫn

| Ngày gửi | Dịp | Số ảnh | Gửi cho người yêu | Chỉnh sửa trên GitHub |
|---|---|---:|---|---|
| 24–25.12.2026 | Giáng sinh | 1 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2026/noel-080eb4/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2026/noel-080eb4) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2026/noel-080eb4/index.html) |
| 01.01.2027 | Tết Dương lịch | 1 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/nam-moi-5cbf4d/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/nam-moi-5cbf4d) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/nam-moi-5cbf4d/index.html) |
| 05–06.02.2027 | Giao thừa và mùng 1 Tết | 2 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/tet-fe4e93/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/tet-fe4e93) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/tet-fe4e93/index.html) |
| 14.02.2027 | Valentine | 1 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/valentine-d8ef7d/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/valentine-d8ef7d) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/valentine-d8ef7d/index.html) |
| 08.03.2027 | Quốc tế Phụ nữ | 1 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/thang-ba-153718/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/thang-ba-153718) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/thang-ba-153718/index.html) |
| 01.06.2027 | Quốc tế Thiếu nhi | 3 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/thieu-nhi-2d9ad2/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/thieu-nhi-2d9ad2) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/thieu-nhi-2d9ad2/index.html) |
| 02.09.2027 | Sinh nhật | 1 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/sinh-nhat-c1600b/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/sinh-nhat-c1600b) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/sinh-nhat-c1600b/index.html) |
| 15.09.2027 | Trung thu | 1 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/trung-thu-cff7b8/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/trung-thu-cff7b8) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/trung-thu-cff7b8/index.html) |
| 20.10.2027 | Ngày Phụ nữ Việt Nam | 2 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/thang-muoi-b1fdb9/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/thang-muoi-b1fdb9) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/thang-muoi-b1fdb9/index.html) |
| 31.10.2027 | Ngày kỷ niệm của hai đứa | 2 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/ky-niem-d1cab1/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/ky-niem-d1cab1) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/ky-niem-d1cab1/index.html) |
| 20.11.2027 | Ngày Nhà giáo Việt Nam | 1 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/nha-giao-c5684e/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/nha-giao-c5684e) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/nha-giao-c5684e/index.html) |
| 24–25.12.2027 | Giáng sinh | 2 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2027/noel-428084/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2027/noel-428084) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2027/noel-428084/index.html) |
| 01.01.2028 | Tết Dương lịch | 2 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2028/nam-moi-ecea43/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/nam-moi-ecea43) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/nam-moi-ecea43/index.html) |
| 25–26.01.2028 | Giao thừa và mùng 1 Tết | 3 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2028/tet-eee899/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/tet-eee899) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/tet-eee899/index.html) |
| 14.02.2028 | Valentine | 2 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2028/valentine-a5e382/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/valentine-a5e382) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/valentine-a5e382/index.html) |
| 08.03.2028 | Quốc tế Phụ nữ | 2 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2028/thang-ba-d8a749/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/thang-ba-d8a749) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/thang-ba-d8a749/index.html) |
| 01.06.2028 | Quốc tế Thiếu nhi | 2 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2028/thieu-nhi-9bf7c6/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/thieu-nhi-9bf7c6) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/thieu-nhi-9bf7c6/index.html) |
| 02.09.2028 | Sinh nhật | 3 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2028/sinh-nhat-7c80bc/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/sinh-nhat-7c80bc) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/sinh-nhat-7c80bc/index.html) |
| 03.10.2028 | Trung thu | 2 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2028/trung-thu-d292c4/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/trung-thu-d292c4) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/trung-thu-d292c4/index.html) |
| 20.10.2028 | Ngày Phụ nữ Việt Nam | 3 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2028/thang-muoi-4c0622/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/thang-muoi-4c0622) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/thang-muoi-4c0622/index.html) |
| 31.10.2028 | Ngày kỷ niệm của hai đứa | 3 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2028/ky-niem-713c9d/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/ky-niem-713c9d) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/ky-niem-713c9d/index.html) |
| 20.11.2028 | Ngày Nhà giáo Việt Nam | 2 | [Mở thiệp](https://buinguyentin.github.io/thu-tay-gui-em/2028/nha-giao-049709/) | [Thư mục](https://github.com/BuiNguyenTin/thu-tay-gui-em/tree/main/docs/2028/nha-giao-049709) · [Sửa HTML](https://github.com/BuiNguyenTin/thu-tay-gui-em/edit/main/docs/2028/nha-giao-049709/index.html) |
