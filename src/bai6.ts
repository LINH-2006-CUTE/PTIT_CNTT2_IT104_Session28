// function task1 (): void {
//     setTimeout(() => {

//              console.log('task 1 da xong');
//     }, 1000);
// }
// function task2 (): void {
//     setTimeout(() => {

//              console.log('task2 da xong');
//     }, 1000);
// }
// function task3 (): void {
//     setTimeout(() => {

//              console.log('task3 da xong');
//     }, 1000);
// }
// task1()
// task2();
// task3();
// console.log(
//     "Hoan thanh!!"
// );

function task1(callback: () => void): void {
  setTimeout(() => {
    console.log("task1 da xong");
    callback();
  }, 1000);
}

function task2(callback: () => void): void {
  setTimeout(() => {
    console.log("task2 da xong");
    callback();
  }, 1500);
}

function task3(callback: () => void): void {
  setTimeout(() => {
    console.log("task3 da xong");
    callback();
  }, 2000);
}

task1(() => {
  task2(() => {
    task3(() => {
      console.log("Hoan thanh!!!!");
    });
  });
});
