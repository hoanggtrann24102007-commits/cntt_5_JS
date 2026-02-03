let booksId = [];
let booksName = [];
let inventoryQuantity = [];

let n = +prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?");

while (n <= 0 || isNaN(n)) {
    n = +prompt("Vui lòng nhập số nguyên dương!");
}

for (let i = 0; i < n; i++) {
    let id;
    do {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    } while (!id);

    let name;
    do {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    } while (!name);

    let qty;
    do {
        qty = +prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`);
    } while (qty < 0 || isNaN(qty));

    booksId.push(id);
    booksName.push(name);
    inventoryQuantity.push(qty);
}

console.log("Tổng số loại sách đang kiểm tra:", booksId.length);

let lowStockCount = 0;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] <= 5) {
        lowStockCount++;
    }
}
console.log("Số lượng sách cần ưu tiên bổ sung (≤ 5 bản):", lowStockCount);

console.log("Mã sách đã hết hàng:");
let hasOutOfStock = false;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] === 0) {
        console.log(booksId[i]);
        hasOutOfStock = true;
    }
}
if (!hasOutOfStock) {
    console.log("Không có");
}

console.log("Danh sách chi tiết:");
for (let i = 0; i < booksId.length; i++) {
    console.log(
        `${i + 1}. Mã sách: ${booksId[i]} | Tên sách: ${booksName[i]} | Tồn kho: ${inventoryQuantity[i]}`
    );
}
