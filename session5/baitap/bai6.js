let cardIds = [];
let names = [];
let bookCodes = [];
let lateDays = [];

let total = +prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?");

while (total <= 0 || isNaN(total)) {
    total = +prompt("Vui lòng nhập số nguyên dương!");
}

for (let i = 0; i < total; i++) {
    let id;
    do {
        id = prompt(`Nhập mã thẻ bạn đọc thứ ${i + 1}:`);
        let exists = false;
        for (let j = 0; j < cardIds.length; j++) {
            if (cardIds[j] === id) {
                exists = true;
                break;
            }
        }
        if (exists) id = "";
    } while (!id);

    let name;
    do {
        name = prompt(`Nhập tên bạn đọc thứ ${i + 1}:`);
    } while (!name);

    let books = prompt("Nhập mã sách đang mượn (cách nhau bởi dấu phẩy):");

    let days;
    do {
        days = +prompt("Nhập số ngày quá hạn:");
    } while (days < 0 || isNaN(days));

    cardIds.push(id);
    names.push(name);
    bookCodes.push(books);
    lateDays.push(days);
}

let countOver10 = 0;
for (let i = 0; i < lateDays.length; i++) {
    if (lateDays[i] >= 10) countOver10++;
}
console.log("Tổng số bạn đọc quá hạn từ 10 ngày trở lên:", countOver10);

console.log("Mã thẻ bạn đọc mượn cả sách JS và PYT:");
for (let i = 0; i < bookCodes.length; i++) {
    let list = bookCodes[i].toUpperCase().split(",");
    let hasJS = false;
    let hasPYT = false;

    for (let j = 0; j < list.length; j++) {
        let code = list[j].trim();
        if (code.startsWith("JS")) hasJS = true;
        if (code.startsWith("PYT")) hasPYT = true;
    }

    if (hasJS && hasPYT) {
        console.log(cardIds[i]);
    }
}

let maxIndex = 0;
for (let i = 1; i < lateDays.length; i++) {
    if (lateDays[i] > lateDays[maxIndex]) {
        maxIndex = i;
    }
}
console.log("Bạn đọc có số ngày quá hạn cao nhất:", names[maxIndex]);

let countOver7 = 0;
for (let i = 0; i < lateDays.length; i++) {
    if (lateDays[i] >= 7) countOver7++;
}

if (countOver7 === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (countOver7 <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
