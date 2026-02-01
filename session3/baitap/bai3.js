let successCount = 0;  
let failCount = 0;     

while (true) {
    let answer = prompt("Có yêu cầu gia hạn mới không? (có/không)");

    if (!answer) {
        console.log("Kết thúc chương trình.");
        break;
    }

    answer = answer.trim().toLowerCase();

    if (answer === "không") {
        break;
    }

    if (answer !== "có") {
        console.log("Vui lòng nhập 'có' hoặc 'không'.");
        continue;
    }

    
    let userName = prompt("Nhập tên bạn đọc:");
    let bookName = prompt("Nhập tên sách:");

    let borrowedDays = +prompt("Nhập số ngày đã mượn hiện tại (>=1):");
    let extendDays = +prompt("Nhập số ngày muốn gia hạn thêm (>=1):");

    if (
        isNaN(borrowedDays) || borrowedDays < 1 ||
        isNaN(extendDays) || extendDays < 1
    ) {
        console.log("Dữ liệu ngày không hợp lệ!");
        failCount++;
        continue;
    }

        let totalDays = borrowedDays + extendDays;

    if (totalDays > 60) {
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        failCount++;
    }
    else if (borrowedDays > 45) {
        console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        failCount++;
    }
    else {
        console.log("Gia hạn thành công");
        successCount++;
    }
}
console.log("Số lần gia hạn thành công", successCount);
console.log("Số lần gia hạn không thành công",failCount );

