let player = [];
let positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];

// nhập số lượng 
let n;
do {
    n = +prompt("Số cầu thủ cần nhập vào đội bóng?");
} while (isNaN(n) || n <= 0);


// function thêm cầu thủ
function pushPlayer(playerString) {
    player.push(playerString);
}
// nhập thông tin
for (let i = 0; i < n; i++) {

    // nhập mã
    let id;
    let duplicate;

    do {
        duplicate = false;
        id = prompt(`Nhập mã cầu thủ thứ ${i + 1}`);

        for (let j = 0; j < player.length; j++) {
            let part = player[j].split("-");
            let existingId = part[0];
            if (existingId === id) {
                alert("Mã đã tồn tại!");
                duplicate = true;
                break;
            }
        }

    } while (!id || duplicate);
    // nhập tên
    let name = prompt("Nhập tên cầu thủ:");

    // chọn vị trí
    let choice;
    do {
        choice = +prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo)");
    } while (isNaN(choice) || choice < 1 || choice > 4);

    let position = positions[choice - 1];


    // ghép chuỗi
    let playerString = `${id}-${name}-${position}`;
    pushPlayer(playerString);
}
// function in danh sách
function printTeam() {
    console.log(`\nĐội bóng hiện tại (${player.length} cầu thủ):`);

    for (let i = 0; i < player.length; i++) {
        let part = player[i].split("-");
        let id = part[0];
        let name = part[1];
        let position = part[2];

        console.log(`${i + 1}. ${id} - ${name} - ${position}`);
    }
}
// in danh sách
printTeam();