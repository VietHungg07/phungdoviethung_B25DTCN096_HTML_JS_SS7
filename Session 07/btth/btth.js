/* 
    Tạo hai mảng
    1. Chứa tên cầu thủ
    2. Chứa số bàn thắng tương ứng


*/

let playerList = [];
let goalList = [];
let choose;

do{
    choose= +prompt(`
        ____________QUẢN LÝ ĐỘI BÓNG____________
        1. Nhập cầu thủ mới
        2. Xem danh sách đội hình
        3. Xem thành tính toàn đội
        4. Tìm vua phá lưới
        0. Thoát
        Vui lòng chọn  từ ( 1 - 0 )
        `);
        switch (choose) {
            case 0:
                console.log("Thoát chương trình");
                break;
            case 1:
                console.log("Nhập cầu thủ mới");
                let name  = prompt("Mời nhập tên cầu thủ");
                let goal = +prompt("Nhập số bàn thắng")
                break;
            case 2:
                //console.log("Xem danh sách đội hình");
                showSquad();
                break;
            case 3:
                console.log(`Tổng số bàn thắng của đội là:`, getTotalGoals());
                break;
            case 4:
                //console.log("Tìm vua phá lưới");
                for (let i = 0; i < goalList.length; i++){
                    if(goalList[i] == findMostGoals(goalList)){
                        console.log(` Cầu thủ ${playerList[i]}
                                      Ghi nhiều bàn nhất: ${goalList[i]} bàn !`);
                    
                    }
                }
                break;
            default:
                console.log("Lựa chọn không hợp lệ!");        
                break;
        }
}while(choose != 0);


// 1. Hàm thêm cầu thủ
function addPlayer(name, goal) {
    playerList.push(name);
    goalList.push(goal);
    console.log(` Thêm cầu thủ ${name} thành công! `);   
}

// 2. Hiển thị danh sách cầu thủ
function showSquad() {
    for (let i = 0; i < playerList.length; i++){
        console.log(` ${i + 1}. ${playerList[i]} ${goalList[i]} bàn`);       
    }
}

// 3. Xem thành tích toàn đội
function getTotalGoals(){
    let sum = 0;
    for(let i = 0; i < goalList.length; i++){
        sum += goalList[i];
    }
    return sum;
 }

 // 4. Tìm vua phá lưới 
 function findMostGoals(goalsArray){
    let max = goalsArray[0];
    for(let i = 0; i < goalsArray.length; i++){
        if(goalsArray[i]> max){

        }
    }
 }