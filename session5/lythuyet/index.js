/* 
    1. Array (mảng): là 1 kiểu dữ liệu có thể lưu nhiều giá trị khác
  2. Cú pháp khai báo mảng: 
     TÊN TỪ KHÓA + TÊN MẢNG = [] ;
     TÊN TỪ KHÓA: (let, const, var)
     TÊN MẢNG: đặt tên theo tên tiếng anh, theo quy tắc camel_case  
  3. Tháo tác với mảng:
    CRUD với mảng 
    C(CREATE): TẠO_ THÊM PHÂN TỬ  )
        + push(): thêm phần tử vào cuối mảng 
        + unshift: thêm vào đầu mảng 
        + spile(index, deleteCount, item);
    R(READ đọc hiển thị )





*/
// Khai báo mảng danh sách sinh viên 

let student = []
student.push("minh")
student.push("quang")
student.splice(1,0,"văn")


let courses = ["html", "css", "js", "python"] 
courses.splice(3,0,"python")




