"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function delayCallback(delay, callback) {
    setTimeout(() => {
    }, delay);
}
const fnc = () => {
    console.log("Hàm delay sẽ chạy sau vài giây");
};
delayCallback(2000, fnc);
