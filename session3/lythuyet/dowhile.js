/* 
    1. dung khi  
        + muốn tab vụ chạy ít nhất 1 lần
        + thường dùng trong bài toán chon menu
    2. cú pháp 
        + do {
        }while 
    3. luồng hoạt động 
        + chạy lần đầu tiên sau đó kiểm tra điều kiện 
        + nếu điều kiện đúng ==> chạy tiếp 
        + nếu sai điều kiện ==> dùng chương trình 




*/

let choose;

do {
  choose = +prompt("mời nhập lựa chọn");

  switch (choose) {
    case 1:
      console.log("chọn chức năng 1");
      break;
    case 2:
      console.log("chọn chức năng 2");
      break;
    default:
      console.log("lựa chọn không hợp lệ");
      break;
  }
} while (choose != 3);
