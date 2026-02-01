/* 
    vong lapwj while 
    1. Khi nào dùng ? không biết trước số lần lặp 
    2. cú pháp : while (condition) {
    
    
    }
    3. luồng hoạt động 






*/




let count = 0;
let password;

while (count < 3) {
    password = prompt("Mời nhập password");

    if (password === "12345") {
        console.log("Chào admin");
        break;
    }

    console.log("Nhập sai");
    count++;
}

if (count === 3) {
    console.log("Tài khoản bị khóa");
}
