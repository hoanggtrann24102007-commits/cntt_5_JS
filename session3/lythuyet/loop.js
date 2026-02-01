/* 
    đoạn code logic được lặp đi lặp lại và tuân theo 1 quy trình nhất định ! 


    trong js có 3 vòng lặp chính 

    1. for
        - biết trước số lần lặp
        _for (khởi tạo , điều kiện , bước nhảy ){
        }
        _luồng hoạt động  
    2. while 
    3. do_while 
    
    I. Khi nào dùng 
    II. Cú pháp 
    III. Luồng hoạt động


*/
// let i;
// for ( i = 1; i < 10; i += 3) {

// }
// console.log(i);


// for (let i = 1; i < 3; i++) {
//     for (let j = 1 ; j < 4; j++) {
//         console.log("j", j);
        
//     }
// }


// let number = 5 
// for (let i = 1; i<=10; i++) {
//     console.log(`${number} x ${i} = ${number*i}`);
// }







for (let i=1 ; i <= 10; i++) {
    document.write(`bảng cửu chương ${i} : <br>`);
    for (let j = 1; j <= 10 ; j++)
        document.write(`${i} x ${j} = ${i*j} <br>`);
        
}