let player = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];
//function in danh sách
function printTeam() {
    console.log("===== DANH SÁCH ĐỘI BÓNG =====");
    for (let i = 0; i < player.length; i++) {
        let part = player[i].split("-");
        let id = part[0];
        let name = part[1];
        let position = part[2];

        console.log(`${i + 1}. ${id} | ${name} | ${position}`);
    }
}
//function đếm
function countPlayer(player) {

    let count = {};

    for (let i = 0; i < player.length; i++) {

        let part = player[i].split("-");
        let position = part[2];

        if (count[position]) {
            count[position]++;
        } else {
            count[position] = 1;
        }
    }

    return count;
}
//function thủ môn
function Goalkeeper() {
    for (let i = 0; i < player.length; i++) {

        let part = player[i].split("-");
        let position = part[2];

        if (position === "Thủ môn") {
            return true;
        }
    }
    return false;
}


// gọi function
printTeam();
console.log(countPlayer(player));
console.log("Có thủ môn không?", Goalkeeper());