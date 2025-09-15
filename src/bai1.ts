// B1: định nghĩa kiểu dữ liệu cho callback function
//B2: Xây dựng hàm
//B3: viết hàm => in ra kết quả
//B4: gọi hàm
type Callback = (result: number) => void;
const total = (a: number, b: number, callback: Callback) => {
  let sum = a + b;
  callback(sum);
};
const callbackFunction : Callback = (number) => {
    console.log("tong hai so la:",number);
    
};
 total (1,2, callbackFunction);

 