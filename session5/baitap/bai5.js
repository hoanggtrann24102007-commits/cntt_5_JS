let a = [];
let b = [];
let c = [];
let d = [];

let n = +prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?");

while (n <= 0 || isNaN(n)) {
    n = +prompt("Vui lòng nhập số nguyên dương!");
}

for (let i = 0; i < n; i++) {
    let x;
    do {
        x = prompt(`Nhập mã sách thứ ${i + 1}:`);
        let t = false;
        for (let j = 0; j < a.length; j++) {
            if (a[j] === x) {
                t = true;
                break;
            }
        }
        if (t) x = "";
    } while (!x);

    let y;
    do {
        y = prompt(`Nhập tên sách thứ ${i + 1}:`);
    } while (!y);

    let z;
    do {
        z = prompt(`Nhập các thể loại của sách thứ ${i + 1} (cách nhau bởi dấu phẩy):`);
    } while (!z);

    let q;
    do {
        q = +prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`);
    } while (q < 0 || isNaN(q));

    a.push(x);
    b.push(y);
    c.push(z);
    d.push(q);
}

let count = 0;
for (let i = 0; i < c.length; i++) {
    if (c[i].toLowerCase().indexOf("lập trình") !== -1) {
        count++;
    }
}
console.log("Tổng số sách thuộc thể loại 'Lập trình':", count);

console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
for (let i = 0; i < c.length; i++) {
    let s = c[i].toLowerCase();
    if (s.indexOf("javascript") !== -1 && s.indexOf("web") !== -1) {
        console.log(a[i]);
    }
}

let m = 0;
for (let i = 1; i < d.length; i++) {
    if (d[i] < d[m]) {
        m = i;
    }
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(`Mã sách: ${a[m]}, Tên sách: ${b[m]}, Tồn kho: ${d[m]}`);
