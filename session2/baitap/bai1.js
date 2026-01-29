let bookName = prompt("Mời bạn nhập tên sách:");
console.log("Tên sách :", bookName);
let bookAuthor = prompt("Mời bạn nhập tên tác giả :");
console.log("Tác giả :", bookAuthor);
let bookYear = +prompt("Năm xuất bản").trim();
console.log("Năm xuất bản :", bookYear);
let Year = new Date().getFullYear();
if (bookYear === Year) {
  console.log("Đây là sách mới!");
} else if (Year - bookYear <= 5) {
  console.log("Sách khá mới");
} else {
  console.log("Sách đã cũ");
}