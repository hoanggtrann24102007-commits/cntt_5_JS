/*

    Các phương thức là việc với mảng giúp xử lý các nghiệp vụ nhanh hơn 
    1. indexOf(): kiểm tra xem phần tử có tổn tại với mảng hay không?
        + Nếu có trả về index
        + Nếu không có trả về -1
    2. inculdes(): kiểm tra phần tử cso tổn tại trong mảng này hay không
        + Trả về true || false
    3. 

*/

let student = [ "THU", "Hoa", "Hồng", "lan"];
let result = students.indexOf("Lan");

if(result!=-1) {
    students.splice(result, 1);
} else {
    console.log(" sinh viên không tồn tại!");
}
/*
    nhập tên sinh viên bất kì, kiểm tra sinh viên có tồn tại trong mảng
    students hay không?

*/
let flag = 0;
for (let i = 0; i < student.length; i++) {
    if ( students[i] )
}









































// tính điểm trung bình 
let sum = 0;
let scores = [7,8,9,10,4,5];
for (let i = 0; i < scores.length; i++) {
    sum += scores[i];
}
let average = sum / scores.length;
console.log("Điểm trung bình là:", average);


// tìm điểm lớn nhất 
let max = 0;
for (let i = 0; i < scores.length; i++) {
    if ( scores[i] > max ) {
        console.log("Điểm max:", scores[i]);
        max = scores[i];
    } 
}