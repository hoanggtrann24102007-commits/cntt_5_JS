let choose;

do {
    choose = +prompt(`
THƯ VIỆN KHOA HỌC
1. Xem danh sách
2. Nhập sách mới
3. Mượn sách
4. Sửa tên sách
5. Sắp xếp sách theo tên
0. Thoát
`);

    switch (choose) {
        case 0:
            console.log("Thoát chương trình");
            break;
//  console.log("xem danh sách");
        case 1:
            console.log("Xem danh sách");
            for (let i = 0; i < books.length; i++) {
                console.log(` sách thứ ${i + 1} có tên là . ${books[i]}`);
            }
            break;

        case 2:
            console.log("Thêm sách");
            let bookName = prompt("Nhập tên sách:");
            if (bookName.includes(bookName)) {
                console.log("Sách đã tồn tại trong thư viện");
            } else {
                books.ushift(bookName);
                console.log("Thêm sách thành công");
            }
            break;

        case 3:
        case 3:
            let borrowName = prompt("Nhập tên sách muốn mượn:");
            let borrowIndex = books.indexOf(borrowName);

            if (borrowIndex === -1) {
                console.log(`Không tìm thấy sách ${borrowName}`);
            } else {
                books.splice(borrowIndex, 1);
                console.log(`Đã cho mượn sách ${borrowName}`);
            }
            break;

        case 4:
            let oldName = prompt("Nhập tên sách cần sửa:");
            let editIndex = books.indexOf(oldName);

            if (editIndex === -1) {
                console.log("Không tìm thấy sách cần sửa");
            } else {
                let newName = prompt("Nhập tên sách mới:");
                books[editIndex] = newName;
                console.log("Cập nhật tên sách thành công");
            }
            break;

        case 5:
            books.sort();
            console.log("Danh sách sau khi sắp xếp:");
            for (let i = 0; i < books.length; i++) {
                console.log(`${i + 1}. ${books[i]}`);
            }
            break;

        default:
            console.log("Lựa chọn không hợp lệ");
    }

} while (choose !== 0);