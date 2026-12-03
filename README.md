# 🌸 Nguyen Van Trung - AI Nihongo Master 🇯🇵
> **Ứng dụng học tiếng Nhật toàn diện kết hợp Local AI Sensei, Luyện thi JLPT, Lộ trình N5-N1, Mini Game phản xạ & Gói VIP Độc Quyền.**  
> **Chạy 100% Offline trên thiết bị di động (On-Device Local AI) – Tối ưu hóa mượt mà cho Android APK.**

---

## 🚀 Các Tính Năng Nổi Bật

### 1. 🤖 Trung Sensei AI (Local On-Device Bot)
- **100% Offline**: Xử lý trực tiếp trên thiết bị, không cần mạng Internet, không lo hết hạn ngạch API key hay độ trễ.
- **Kịch bản hội thoại thực tế**: Giao tiếp tại cửa hàng tiện lợi Kombini, phỏng vấn xin việc làm thêm Baito, hỏi đường Tokyo...
- **Phân tích ngữ pháp & Trợ từ**: Tự động giải thích chi tiết trợ từ (は/が, に/で), chia thể động từ (て/ない/た).
- **Phát âm tiếng Nhật chuẩn**: Tích hợp Text-to-Speech (TTS) đọc từng câu thoại với giọng chuẩn Tokyo.

### 2. 🗺️ Lộ Trình Học Bài Bản N5 -> N1 (Roadmap)
- Chia cấp độ rõ ràng: N5 (Nhập môn), N4 (Sơ cấp), N3 (Trung cấp), N2 (Cao cấp), N1 (Bậc thầy).
- Mỗi bài học tích hợp đầy đủ 3 thành phần:
  - **Từ vựng (Goi)**: Có Kanji, Furigana, Romaji, nghĩa tiếng Việt, câu ví dụ thực tế.
  - **Ngữ pháp (Bunpou)**: Cấu trúc câu, giải thích cách dùng, ví dụ đối chiếu.
  - **Flashcard Kanji**: Lật thẻ 3D tương tác xem âm Hán Việt, Onyomi, Kunyomi và từ ghép thường gặp.
- Bảng 50 chữ cái Gojūon (Hiragana & Katakana) tra cứu nhanh 1 chạm kèm phát âm.

### 3. ⏱️ Luyện Thi Thử JLPT Bấm Giờ (JLPT Mock Exams)
- Đề thi chuẩn format kỳ thi năng lực tiếng Nhật quốc tế.
- Đồng hồ đếm ngược theo thời gian thực.
- Chấm điểm tự động và xếp loại Đỗ/Trượt (合格 Goukaku / 不合格 Fugoukaku).
- Xem lại toàn bộ bài thi và đọc lời giải thích chi tiết cho từng phương án.

### 4. 🎮 Mini Game Phản Xạ: Kanji Flash Match ⚡
- Thử thách phản xạ tốc độ cao trong 6 giây.
- Hệ thống tính điểm Combo Multiplier (x2, x3, x4).
- Lưu kỷ lục điểm cao (High Score) và nhận điểm thưởng EXP.

### 5. 👑 Gói VIP & Đặc Quyền Độc Quyền (Nguyen Van Trung VIP Club)
- Mở khóa trọn bộ tài liệu cao cấp N3 - N1 và văn hóa công sở Nhật.
- Không giới hạn số lượt hỏi đáp với Trung Sensei AI.
- Huy hiệu VIP Gold lấp lánh xuất hiện trên toàn bộ giao diện app.
- Tính năng kích hoạt / hủy dùng thử VIP ngay lập tức trong 1 chạm.

---

## 🛠️ Kiến Trúc Kỹ Thuật & Tối Ưu

- **Framework**: Flutter 3.47+ & Dart 3.13+
- **Kiến trúc**: Clean Architecture phân tách rõ ràng Models, Data, Services, Screens, Widgets.
- **Lưu trữ Cục bộ (Local Persistence)**: `shared_preferences` lưu trạng thái học tập, Streak, XP, VIP Status.
- **Text-to-Speech (TTS)**: `flutter_tts` phát âm bản xứ mượt mà.
- **CI/CD Tự động hóa**: GitHub Actions (`.github/workflows/build_apk.yml`) tự động phân tích code, chạy test và build file APK Release.

---

## 📦 Hướng Dẫn Build Android APK

```bash
# Cài đặt thư viện
flutter pub get

# Kiểm tra code
flutter analyze
flutter test

# Build APK Release siêu tối ưu
flutter build apk --release
```
*File APK sau khi build sẽ nằm tại: `build/app/outputs/flutter-apk/app-release.apk`*
