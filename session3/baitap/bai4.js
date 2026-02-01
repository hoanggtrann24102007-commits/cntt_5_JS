let totalBook = 0; // Tổng số sách đã kiểm kê
let lostBook = 0; // Số sách mất
let outOfStockBook = 0; // Số sách hết hàng
let manyStockBook = 0; // Sách tồn kho nhiều
let normalStockBook = 0; // Sách tồn kho bình thường

while (true) {
  let answer = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

  if (answer === null || answer.trim() === "") {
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

  let bookId = prompt("Nhập mã sách:");
  if (!bookId || bookId.trim() === "") {
    console.log("Mã sách không được để trống!");
    continue;
  }

  let bookName = prompt("Nhập tên sách:");

  let quantity = Number(prompt("Nhập số lượng thực tế trong kho (>= 0):"));
  if (Number.isNaN(quantity) || quantity < 0) {
    console.log("Số lượng không hợp lệ!");
    continue;
  }

  let status = Number(
    prompt("Nhập tình trạng sách:\n1 - Bình thường\n2 - Mất"),
  );

  if (status !== 1 && status !== 2) {
    console.log("Tình trạng sách không hợp lệ!");
    continue;
  }

  totalBook++;

  if (status === 2) {
    console.log("Sách bị mất");
    lostBooks++;
  } else if (status === 1 && quantity === 0) {
    console.log("Sách hết hàng");
    outOfStockBook++;
  } else if (status === 1 && quantity >= 10) {
    console.log("Sách tồn kho nhiều");
    manyStockBook++;
  } else {
    console.log("Sách tồn kho bình thường");
    normalStockBook++;
  }
}

console.log("Tổng số sách đã kiểm kê:", totalBooks, "cuốn");
console.log("Số sách mất:", lostBooks, "cuốn");
console.log("Số sách hết hàng:", outOfStockBooks, "cuốn");
