let total = +prompt("Hôm nay có bao nhiêu lượt mượn sách?");

if (total <= 0 || !Number.isInteger(total)) {
    console.log("Số lượt mượn không hợp lệ!");
    return;
}

let count = 0;
let countTime = 0;

for (let i = 1; i <= total; i++) {
    console.log(` Lượt mượn thứ ${i} `);

    let userName = prompt("Nhập tên người mượn:");
    let bookName = prompt("Nhập tên sách:");
    let days = +prompt("Nhập số ngày mượn (1 - 30):");

    if (days < 1 || days > 30) {
        console.log("Số ngày mượn không hợp lệ!!!");
        continue;
    }

    if (days <= 14) {
        console.log("Mượn thành công");
    } else if (days >= 15 && days <= 21) {
        console.log("Cảnh báo: Mượn quá hạn nhẹ");
        countTime++;
    } else if ( day > 21) {
      console.log("Cảnh báo: Mượn quá hạn nghiêm trọng");
      countTime++;
    }
        
    }

    count++;

console.log("Tổng số lượt mượn hôm nay là: " + count);
console.log("Số lượt trả muộn (≥ 15 ngày)" +countTime);


