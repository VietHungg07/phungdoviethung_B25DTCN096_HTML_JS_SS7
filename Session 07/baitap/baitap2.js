// dữ liệu bài cho
let playerId = ["P001", "P002", "P003", "P004", "P005"];

let playerName = [
    "Nguyễn Văn A",
    "Trần Thị B",
    "Lê Văn C",
    "Phạm Văn D",
    "Hoàng Thị E"
];

let playerJerseyNumber = [10, 7, 8, 9, 11];
//in đội bóng
function printTeam() {

    console.log("===== DANH SÁCH ĐỘI BÓNG =====");

    for (let i = 0; i < playerId.length; i++) {
        console.log(
            `${i + 1}. ${playerId[i]} - ${playerName[i]} - Số áo: ${playerJerseyNumber[i]}`
        );
    }
}
//cập nhâtj
function updatePlayer(newId, newName, newJerseyNumber) {
    for (let i = 0; i < playerId.length; i++) {
        if (playerId[i] === newId) {

            playerName[i] = newName;
            playerJerseyNumber[i] = newJerseyNumber;

            return true; 
        }
    }
    return false; 
}
//in danh sacgs
printTeam();
//cầu thủ cần cập nhật
let inputId = prompt("Nhập mã cầu thủ muốn cập nhật (ví dụ: P001):");
//nhập tên mới
let newName = prompt("Nhập tên mới cho cầu thủ:");
//nhập số áo mới
let newJerseyNumber;
do {
    newJerseyNumber = +prompt("Nhập số áo mới (1-99):");
} while (isNaN(newJerseyNumber) || newJerseyNumber < 1 || newJerseyNumber > 99);
//function cập nhật
let result = updatePlayer(inputId, newName, newJerseyNumber);
//kết quả
if (result) {
    console.log("Cập nhật thành công!\n");
    printTeam();
} else {
    console.log("Không tìm thấy cầu thủ với mã này!");
}