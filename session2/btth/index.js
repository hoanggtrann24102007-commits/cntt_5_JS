let usedName = prompt("Mời bạn nhập tên:").trim();
console.log("Họ và Tên:", usedName);
let positionUse = prompt(
  "Mời bạn nhập vai trò (admin / student / guest):",
).toLocaleLowerCase();
let monneyBank = +prompt(" Số dư tài khoản thẻ :");
console.log("Số dư tài khoản thẻ : ", monneyBank);
let card = prompt("Nhập trạng thái thẻ (true nếu hoạt động):");
let day = +prompt("Nhập số ngày quá hạn trả sách:");
// Kiểm tra quyền
let roleMessage = "";
switch (positionUse) {
  case "admin":
    roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";
    break;
  case "student":
    roleMessage = "Chào sinh viên, bạn có thể mượn sách";
    break;
  case "guest":
    roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
    break;
  default:
    roleMessage = "Lỗi: Vai trò không hợp lệ!";
}
console.log("Quyền hạn:", roleMessage);

// Kiểm tra điều kiện mượn sách
let check =
  usedName != null &&
  (positionUse == "admin" || positionUse == "student") &&
  monneyBank > 0 &&
  card == "true";
if (check) {
  console.log("đủ điều kiện mượn sách");
} else {
  console.log("không đủ điều kiện mượn sách");
}

// Tính phí trả sách dự vào ngày quá hạn
if (day == 0) {
  console.log("cảm ơn bạn đã trả đúng hạn");
} else if (day <= 5) {
  console.log("Tổng số tiền là:", day * 5000);
} else if (day <= 10) {
  console.log("Tổng số tiền là:", day * 10000);
} else if (day > 10) {
  console.log("Phạt 200.000 , khóa tài khoản");
} else {
  console.log(`${day} không hợp lệ`);
}
