"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const total = (a, b, callback) => {
    let sum = a + b;
    callback(sum);
};
const callbackFunction = (number) => {
    console.log("tong hai so la:", number);
};
total(1, 2, callbackFunction);
