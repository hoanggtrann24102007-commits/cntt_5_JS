let totalRequests = 0; // Tổng số yêu cầu đã xử lý
let successRequests = 0; // Số yêu cầu đặt trước thành công
let rejectedRequests = 0; // Số yêu cầu bị từ chối
let pendingRequests = 0; // Số yêu cầu chờ xét duyệt

while (true) {
  let answer = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");

  if (answer === null || answer.trim() === "") {
    break;
  }

  answer = answer.trim().toLowerCase();

  if (answer === "không") {
    break;
  }

  if (answer !== "có") {
    console.log("Vui lòng nhập 'có' hoặc 'không'.");
    continue;
  }

  let userName = prompt("Nhập tên bạn đọc:");
  console.log("Họ và Tên : ", userName);

  let bookId = prompt("Nhập mã sách muốn đặt trước:");
  console.log("Mã cuốn sách : ", bookId);

  let bookName = prompt("Nhập tên sách (tham khảo):");
  console.log("Tên sách tham khảo là : ", bookName);

  let waitingDays = +prompt("Nhập số ngày dự kiến chờ (>= 1):");
  if (waitingDays < 1) {
    console.log("Số ngày chờ không hợp lệ!");
    continue;
  }

  let priority = +prompt(
    "Nhập mức ưu tiên:\n" +
      "1 - Sinh viên bình thường\n" +
      "2 - Giảng viên / Nghiên cứu sinh\n" +
      "3 - Nhân viên thư viện / Đặc cách",
  );

  if (priority !== 1 && priority !== 2 && priority !== 3) {
    console.log("Mức ưu tiên không hợp lệ!");
    continue;
  }

  totalRequests++;

  if (waitingDays > 45) {
    console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
    rejectedRequests++;
  } else if (priority === 3) {
    console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
    successRequests++;
  } else if (priority === 2 && waitingDays <= 30) {
    console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
    successRequests++;
  } else if (priority === 1 && waitingDays <= 21) {
    console.log("Đặt trước thành công");
    successRequests++;
  } else {
    console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
    pendingRequests++;
  }
}

console.log("Tổng số yêu cầu đã xử lý:", totalRequests);
console.log("Số yêu cầu được đặt trước thành công:", successRequests);
console.log("Số yêu cầu bị từ chối:", rejectedRequests);
console.log("Số yêu cầu chờ xét duyệt:", pendingRequests);
