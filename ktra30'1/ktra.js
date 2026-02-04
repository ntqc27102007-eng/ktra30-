let names = "Quy, Nam, Lan, Hung, Nam";
let students = names.split("-");
students.reverse();

if (students.includes("Lan")) {
    console.log("Ten Lan khong ton tai trong mang");
} else {
    console.log("Ten Lan ton tai trong mang");
}
let index = students.indexOf("Nam");
console.log(`Vi tri ten cua Nam la: ${index}`);