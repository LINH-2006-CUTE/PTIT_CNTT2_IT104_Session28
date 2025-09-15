type Callback = (result: boolean) => void;

function checkCondition (check:boolean,callback: Callback): void {
   setTimeout(() => {
    
        callback (check);
   }, 1000);


}
const myCheck: Callback =(result) => {
   console.log("Dieu kien tra ve:",result);
   
};
checkCondition(true,myCheck);
checkCondition(false,myCheck);