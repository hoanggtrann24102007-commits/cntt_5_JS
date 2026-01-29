let bookName = prompt("Nhập tên sách:");
let userName = prompt("Nhập tên người mượn:");
let likePeople = +prompt("Nhập mức độ yêu thích (1 đến 5):");
if (likePeople == 5 || likePeople == 4) {
  console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} else if (likePeople === 3) {
  console.log("Sách này khá ổn, có thể mượn");
} else if (likePeople == 2 || likePeople == 1) {
  console.log("Sách này bạn có thể cân nhắc mượn lại sau");
} else {
  console.log("Mức độ yêu thích không hợp lệ, vui lòng nhập từ 1 đến 5");
}
