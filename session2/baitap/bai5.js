let bookName = prompt("Nhập tên sách:");
let bookStatus = prompt("Nhập trạng thái sách (có sẵn / đã mượn):");
let publishYear = +prompt("Nhập năm xuất bản:");
let Year = new Date().getFullYear();
let yearDiff = Year - publishYear;
if (bookStatus === "có sẵn" && yearDiff <= 5) {
  console.log("Sách này mới và có sẵn để mượn");
} 
else if (bookStatus == "đã mượn" && yearDiff <= 10) {
  console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
} 
else if (bookStatus == "đã mượn" && yearDiff > 10) {
  console.log("Sách này đã mượn và khá cũ");
} 
else if (bookStatus == "có sẵn" && yearDiff > 5) {
  console.log("Sách này có sẵn nhưng đã lâu năm");
} 
else {
  console.log("Thông tin sách không hợp lệ");
}