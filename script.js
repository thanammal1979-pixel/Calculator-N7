function AdditionOfNO() {
let Number1 = Number(document.getElementById("AddNO1").value);
let Number2 = Number(document.getElementById("AddNO2").value);
let OutputAdd = Number1 + Number2;

document.getElementById("OutputShow").innerText="Output = " + OutputAdd;
}