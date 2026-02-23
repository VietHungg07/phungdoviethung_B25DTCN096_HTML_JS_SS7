/* 

    THAM SỐ: PARAM : Giá trị được khai báo trực tiếp trong hàm
    ĐỐI SỐ: ARGRUMENT : Giá trị khi GỌI HÀM
    ==> GIÚP HÀM CÓ KHẢ NĂNG TÁI SỬ DỤNG ( VIẾT 1 LẦN NHƯNG SỬ DỤNG ĐƯỢC NHIỀU LẦN)



*/

// CHO MẢNG SỐ NGUYÊN BẤT KỲ TÍNH TỔNG CÁC SỐ NGUYÊN TRONG MẢNG
let numbers1 = [1, 3, 5, 7, 6];
let numbers2 = [2, 4, 6, 3, 5];
function totalNumber(param){
    console.log("param",param);
    let sum = 0;
    for( let index = 0; index < param.length; index++ ){
        sum += param[index];
    }
    console.log(` Tổng các số trong mảng ${param} = ${sum}`);
    
}
totalNumber(numbers1);
totalNumber(numbers2);