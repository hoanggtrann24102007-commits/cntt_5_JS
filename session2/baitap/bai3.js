let bookName = prompt("Nhập tên sách:").trim().toUpperCase();
let role = prompt("Nhập thể loại sách (Khoa học / Lịch sử / Văn học / Truyện):",
);
let book = prompt("Nhập tình trạng sách (có sẵn / đã mượn):");
if (role == "khoa học" || role == "lịch sử") {
  if (book == "có sẵn") {
    console.log("Sách này có sẵn trong thư viện");
  } else {
    console.log("Sách đã được mượn");
  }
} else if (role == "văn học" || role == "truyện") {
  console.log("Sách này có thể đọc giải trí");
} else {
  console.log("Thể loại sách không hợp lệ");
}
