# TH01. Ứng dụng ghi chú cá nhân (My Notes)

**Cao Văn Thượng · Sinh viên**

## 1. Giới thiệu

Ứng dụng My Notes được xây dựng bằng React Native và Expo, giúp người dùng quản lý các ghi chú cá nhân.

## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- Visual Studio Code

## 3. Chức năng chính

- Hiển thị danh sách ghi chú.
- Thêm ghi chú mới.
- Xem nội dung chi tiết ghi chú.
- Chỉnh sửa ghi chú.
- Xóa ghi chú.
- Tìm kiếm ghi chú theo tiêu đề.

## 4. Cấu trúc thư mục

```text
th01-notes/
├── App.js
├── package.json
├── README.md
├── images/
│   ├── danhsach.png
│   ├── themghichu.png
│   └── chitiet.png
└── src/
    ├── components/
    │   └── NoteItem.js
    └── screens/
        ├── NoteListScreen.js
        ├── NoteDetailScreen.js
        └── NoteFormScreen.js
```

## 5. Cài đặt và chạy chương trình

**Bước 1:** Mở thư mục dự án bằng Visual Studio Code.

**Bước 2:** Mở Terminal và chạy lệnh:

```bash
npm install
```

**Bước 3:** Chạy ứng dụng trên trình duyệt:

```bash
npx expo start --web
```

Ứng dụng sẽ được mở trên trình duyệt web.

## 6. Hình ảnh kết quả

### 6.1. Màn hình danh sách ghi chú

![alt text](th01.1.png)

### 6.2. Màn hình thêm ghi chú

![alt text](th01.2.jpg)

### 6.3. Màn hình chi tiết ghi chú

![alt text](th01.3.jpg)

## 7. Kết luận

Ứng dụng đã xây dựng các chức năng quản lý ghi chú cơ bản gồm thêm, xem, sửa, xóa và tìm kiếm. Qua bài thực hành, em đã làm quen với React Native, Expo và cách tổ chức mã nguồn thành các component và màn hình riêng biệt.