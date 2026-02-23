let playerId = [];
let playerPosition = [];

let position = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];

let n;

do {
    n = +prompt("Số cầu thủ cần nhập?");
} while (isNaN(n) || n <= 0);
// thông tin
for (let i = 0; i < n; i++) {
    // nhập mã 
    let playerNumber;
    let duplicate;
    do {
        duplicate = false;
        playerNumber = prompt(`Nhập mã cho cầu thủ thứ ${i + 1}`);
        for (let j = 0; j < playerId.length; j++) {
            if (playerId[j] === playerNumber) {
                alert("Mã đã tồn tại!");
                duplicate = true;
                break;
            }
        }
    } while (!playerNumber || duplicate);
    playerId.push(playerNumber);
    // vị trí
    let choice;
    do {
        choice = +prompt("Chọn vị trí (1. Thủ môn | 2. Hậu vệ | 3. Tiền vệ | 4. Tiền đạo)");
    } while (isNaN(choice) || choice < 1 || choice > 4);
    playerPosition.push(position[choice - 1]);
}
//function in
function printTeam() {
    console.log(`Đội bóng hiện tại (${playerId.length} cầu thủ):`);

    for (let i = 0; i < playerId.length; i++) {
        console.log(`${i + 1}. ${playerId[i]} - ${playerPosition[i]}`);
    }
}
//function đếm
function countAllPosition() {
    for (let i = 0; i < position.length; i++) {
        let count = 0;
        for (let j = 0; j < playerPosition.length; j++) {
            if (playerPosition[j] === position[i]) {
                count++;
            }
        }
        console.log(`${position[i]}: ${count} cầu thủ`);
    }
}
//dùng function
printTeam();
console.log("----- Thống kê vị trí -----");
countAllPosition();