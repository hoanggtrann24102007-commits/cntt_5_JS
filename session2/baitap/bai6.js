let bookName = prompt("Nhập tên sách:");
let userName = prompt("Nhập tên người mượn:");
let bookStatus = prompt("Nhập tình trạng sách (có sẵn / đã mượn / không có sẵn):");
let day = +prompt("Nhập số ngày mượn:");
let Card = prompt("Bạn có thẻ thư viện không? (có / không):");
if (bookStatus == "có sẵn" && Card == "có") {
  console.log("Chúc mừng, bạn có thể mượn sách này");
}
else if (bookStatus == "đã mượn" && day < 30) {
  if (Card == "có") {
    console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
  } else if (Card == "không") {
    console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
  } else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
  }
}
else if (bookStatus == "không có sẵn") {
  console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
}
else {
  console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}
