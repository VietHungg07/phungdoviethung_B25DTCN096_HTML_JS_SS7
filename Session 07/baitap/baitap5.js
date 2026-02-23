let player = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];
// tất cả vtri
function allPosition() {

    let positions = [];

    for (let i = 0; i < player.length; i++) {

        let part = player[i].split("-");
        let pos = part[2];
        if (!positions.includes(pos)) {
            positions.push(pos);
        }
    }
    return positions;
}
//tên dài nhất
function longestName() {

    let longestName = "";
    let max = 0;

    for (let i = 0; i < player.length; i++) {

        let part = player[i].split("-");
        let name = part[1];

        if (name.length > max) {
            max = name.length;
            longestName = name;
        }
    }
    return longestName;
}
//đếm theo kí tự nhập
function countPlayer(letter) {
    let count = 0;
    let target = letter.toLowerCase();
    for (let i = 0; i < player.length; i++) {
        let part = player[i].split("-");
        let name = part[1];
        let firstChar = name[0].toLowerCase();
        if (firstChar === target) {
            count++;
        }
    }
    return count;
}
// gọi
console.log("Các vị trí:", allPosition());

console.log("Tên dài nhất:", longestName());
// Nhập ký tự từ người dùng
let inputLetter;
do {
    inputLetter = prompt("Nhập 1 ký tự cần kiểm tra:");
} while (!inputLetter || inputLetter.length !== 1);
let result = countPlayer(inputLetter);

console.log(`Có ${result} cầu thủ có tên bắt đầu bằng "${inputLetter}"`);