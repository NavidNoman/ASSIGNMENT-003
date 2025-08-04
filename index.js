/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
console.log(15/2);




/** Problem -02 ( Cycle or Laptop ) */
var money = 9999;
//write your code here
if(money <10000){
    console.log("Chocolate");
}else if(money > 9999 && money < 45000){
    console.log("Cycle");
}else {
    console.log("Laptop");
}



/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for (let i = 1; i < lastDay; i++) {
    if (i%3 != 0 ) {
        console.log(i + " - rest");
    }else{
        console.log(i + " - medicine");
    }
    
}




/** Problem 04 - (Delete / Store) */

var fileName= "pdfData.mp4";
//write your code here

if (fileName.split(".")[1] == "pdf" || fileName.split(".")[1] == "docx" ||fileName.split(".")[1] == "mp4" ){
    console.log("Store");
}else{
    console.log("Delete");
}






/** Problem 05 - ( PH Email Generator )  */
var student= { name: "monu" , roll: 99,department: "eee"  };
//write your code here
console.log((student.name +  student.roll + "." + student.department + "." + "@ph.ac.bd").toLowerCase());








/** Problem 06 :  (Current Salary )  */
var experience = 3;
var startingSalary = 15000;
//write your code here
let salary = startingSalary
for (let i = 1; i <= experience; i++) {
    salary = salary + ((5/100) * salary);
}
console.log(salary.toFixed(2));
