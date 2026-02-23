/*  

    RETURN : GIÁ TRỊ TRẢ VỀ CỦA HÀM VÀ KẾT THÚC HÀM
        + CHỈ DÙNG VỚI HÀM
        + KHÔNG ĐƯỢC VIẾT CÂU LỆCH SAU RETURN

*/

function sum(){
    let a = 5;
    let b = 6;
    return;
    console.log(` Tổng a cộng b = `,a+b);
}
sum();

function checkEmail(){
    let Email =  prompt("Mời bạn nhập Email");
    if( Email.includes("@")){
        return true
    }
    return false;
}
if(checkEmail()){
    console.log("Email hợp lệ");
}else{
    console.log("Email không hợp lệ! ");
    
}