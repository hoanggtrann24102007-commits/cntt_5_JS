let a = 0; // tổng số phản hồi
let b = 0; // khiếu nại nghiêm trọng
let c = 0; // khiếu nại trung bình
let d = 0; // khiếu nại nhẹ
let e = 0; // đề xuất cải thiện
let f = 0; // phản hồi tích cực

while (true) {
  let g = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");

  if (g === null || g.trim() === "") {
    break;
  }

  g = g.trim().toLowerCase();

  if (g === "không") {
    break;
  }

  if (g !== "có") {
    console.log("Vui lòng nhập 'có' hoặc 'không'.");
    continue;
  }

  let h = prompt("Nhập tên bạn đọc:");
  if (!h || h.trim() === "") {
    console.log("Tên bạn đọc không được để trống!");
    continue;
  }

  let i = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");

  let j = Number(
    prompt(
      "Nhập loại phản hồi:\n" +
        "1 - Phàn nàn / Khiếu nại\n" +
        "2 - Đề xuất cải thiện\n" +
        "3 - Phản hồi tích cực / Khen ngợi",
    ),
  );

  if (j !== 1 && j !== 2 && j !== 3) {
    console.log("Loại phản hồi không hợp lệ!");
    continue;
  }

  let k = 0;
  if (j === 1) {
    k = Number(
      prompt(
        "Nhập mức độ nghiêm trọng:\n" +
          "1 - Nhẹ\n" +
          "2 - Trung bình\n" +
          "3 - Nghiêm trọng",
      ),
    );

    if (k !== 1 && k !== 2 && k !== 3) {
      console.log("Mức độ nghiêm trọng không hợp lệ!");
      continue;
    }
  }

  let l = prompt("Nhập nội dung ngắn gọn (tham khảo):");

  a++;

  if (j === 1 && k === 3) {
    console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
    b++;
  } else if (j === 1 && k === 2) {
    console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
    c++;
  } else if (j === 1 && k === 1) {
    console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
    d++;
  } else if (j === 2) {
    console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
    e++;
  } else if (j === 3) {
    console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
    f++;
  }
}

console.log("===== BÁO CÁO CUỐI CA =====");
console.log("Tổng số phản hồi/khiếu nại:", a);
console.log("Khiếu nại nghiêm trọng:", b);
console.log("Khiếu nại trung bình:", c);
console.log("Khiếu nại nhẹ:", d);
console.log("Đề xuất cải thiện:", e);
console.log("Phản hồi tích cực:", f);
