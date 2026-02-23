//dữ liệu mẫu
let player = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];
//tên ngắn nhất
function shortestName() {
    let firstPart = player[0].split("-");
    let shortestName = firstPart[1];

    for (let i = 1; i < player.length; i++) {

        let part = player[i].split("-");
        let name = part[1];

        if (name.length < shortestName.length) {
            shortestName = name;
        }
    }
    return shortestName;
}
// tìm tên gtri truyền vào
function countPlayer(length) {
    let count = 0;
    for (let i = 0; i < player.length; i++) {
        let part = player[i].split("-");
        let position = part[2];
        if (position.length > length) {
            count++;
        }
    }
    return count;
}
console.log("Tên cầu thủ ngắn nhất:", shortestName());
let inputLength = +prompt("Nhập độ dài vị trí cần kiểm tra:");
console.log("Số cầu thủ có tên vị trí dài hơn:", countPlayer(inputLength));