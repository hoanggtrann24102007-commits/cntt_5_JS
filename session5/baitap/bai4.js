let a = [];
let b = [];
let c = [];

let n = +prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?");

while (n <= 0 || isNaN(n)) {
    n = +prompt("Vui lòng nhập số nguyên dương!");
}

for (let i = 0; i < n; i++) {
    let x;
    do {
        x = prompt(`Nhập mã sách thứ ${i + 1}:`);
    } while (!x);

    let y;
    do {
        y = prompt(`Nhập tên sách thứ ${i + 1}:`);
    } while (!y);

    let z;
    do {
        z = +prompt(
            `Nhập tình trạng ban đầu (1-Hỏng nhẹ, 2-Hỏng nặng, 3-Cần sửa gấp):`
        );
    } while (z < 1 || z > 3 || isNaN(z));

    let s = "";
    if (z === 1) s = "Hỏng nhẹ";
    if (z === 2) s = "Hỏng nặng";
    if (z === 3) s = "Cần sửa gấp";

    a.push(x);
    b.push(y);
    c.push(s);
}

console.log("Danh sách ban đầu:");
for (let i = 0; i < a.length; i++) {
    console.log(`${i + 1}. ${a[i]} | ${b[i]} | ${c[i]}`);
}

let ch;
do {
    ch = +prompt(
        "Chọn chức năng:\n1. Sửa tình trạng\n2. Xóa sách\n0. Kết thúc"
    );

    if (ch === 1) {
        let m = prompt("Nhập mã sách cần sửa:");
        let p = -1;

        for (let i = 0; i < a.length; i++) {
            if (a[i] === m) {
                p = i;
                break;
            }
        }

        if (p !== -1) {
            let t;
            do {
                t = +prompt(
                    "Chọn tình trạng mới:\n1.Hỏng nhẹ\n2.Hỏng nặng\n3.Cần sửa gấp\n4.Đã sửa xong\n5.Loại bỏ"
                );
            } while (t < 1 || t > 5 || isNaN(t));

            if (t === 1) c[p] = "Hỏng nhẹ";
            if (t === 2) c[p] = "Hỏng nặng";
            if (t === 3) c[p] = "Cần sửa gấp";
            if (t === 4) c[p] = "Đã sửa xong";
            if (t === 5) c[p] = "Loại bỏ";
        }

        console.log("Danh sách hiện tại:");
        for (let i = 0; i < a.length; i++) {
            console.log(`${i + 1}. ${a[i]} | ${b[i]} | ${c[i]}`);
        }
    }

    if (ch === 2) {
        let m = prompt("Nhập mã sách cần xóa:");
        let p = -1;

        for (let i = 0; i < a.length; i++) {
            if (a[i] === m) {
                p = i;
                break;
            }
        }

        if (p !== -1) {
            a.splice(p, 1);
            b.splice(p, 1);
            c.splice(p, 1);
        }

        console.log("Danh sách hiện tại:");
        for (let i = 0; i < a.length; i++) {
            console.log(`${i + 1}. ${a[i]} | ${b[i]} | ${c[i]}`);
        }
    }
} while (ch !== 0);

let r = 0;
let l = 0;

for (let i = 0; i < c.length; i++) {
    if (c[i] === "Đã sửa xong") r++;
    if (c[i] === "Loại bỏ") l++;
}

console.log("BÁO CÁO CUỐI");
console.log("Tổng số sách còn lại:", a.length);
console.log("Số sách đã sửa xong:", r);
console.log("Số sách loại bỏ:", l);

if (a.length > 0) {
    console.log("Danh sách sách còn lại:");
    for (let i = 0; i < a.length; i++) {
        console.log(`${i + 1}. ${a[i]} | ${b[i]} | ${c[i]}`);
    }
}
