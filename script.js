// let totalIncome = 0;
// let totalExpense = 0;
// let totalProfit = 0;
// let items = [];
// let selectedType = "Loss"; 

// function setType(type) {
//     selectedType = type;

//     const buyBtn = document.getElementById("buyBtn");
//     const sellBtn = document.getElementById("sellBtn");

//     buyBtn.classList.remove("active");
//     sellBtn.classList.remove("active");

//     if (type === "Loss") {
//         buyBtn.classList.add("active");
//     } else {
//         sellBtn.classList.add("active");
//     }
// }

// function getItems() {

//     let userItem = document.getElementById("ItemName").value.trim();
//     let userAmount = Number(document.getElementById("Amount").value);

//     if (userItem === "" || userAmount <= 0) {
//         alert("Please enter valid data");
//         return;
//     }

//     let object = {
//         name: userItem,
//         amount: userAmount,
//         type: selectedType
//     };

//     if (selectedType === "Loss") {
//         totalExpense += userAmount;  
//     } else {
//         totalIncome += userAmount;    
//     }

//     totalProfit = totalIncome - totalExpense;

//     items.unshift(object);

//     printData();

//     document.getElementById("ItemName").value = "";
//     document.getElementById("Amount").value = "";
// }

// function printData() {

//     document.getElementById("totalIncome").innerHTML = totalIncome + " Rs";
//     document.getElementById("totalExpense").innerHTML = totalExpense + " Rs";
//     document.getElementById("totalProfit").innerHTML = totalProfit + " Rs";

//     let listData = "";

//     for (let i = 0; i < items.length; i++) {

//         let colorClass = items[i].type === "Loss" ? "red" : "green";

//         listData += `
//         <div class="list ${colorClass}">
//             <span>${items[i].name}</span>
//             <span>${items[i].amount} Rs</span>
//         </div>`;
//     }

//     document.getElementById("listDetail").innerHTML = listData;
// }


let totalIncome = 0;
let totalExpense = 0;
let totalProfit = 0;

let selectedType = "Loss";

let items = JSON.parse(localStorage.getItem("items")) || [];

// Page load par totals calculate karo
calculateTotals();
printData();

function setType(type) {

    selectedType = type;

    const buyBtn = document.getElementById("buyBtn");
    const sellBtn = document.getElementById("sellBtn");

    buyBtn.classList.remove("active");
    sellBtn.classList.remove("active");

    if (type === "Loss") {
        buyBtn.classList.add("active");
    } else {
        sellBtn.classList.add("active");
    }
}

function getItems() {

    let userItem = document.getElementById("ItemName").value.trim();
    let userAmount = Number(document.getElementById("Amount").value);

    if (userItem === "" || userAmount <= 0) {
        alert("Please enter valid data");
        return;
    }

    let object = {
        name: userItem,
        amount: userAmount,
        type: selectedType
    };

    items.unshift(object);

    // localStorage mein save
    localStorage.setItem("items", JSON.stringify(items));

    calculateTotals();
    printData();

    document.getElementById("ItemName").value = "";
    document.getElementById("Amount").value = "";
}

function calculateTotals(){

    totalIncome = 0;
    totalExpense = 0;

    for(let i = 0; i < items.length; i++){

        if(items[i].type === "Loss"){
            totalExpense += items[i].amount;
        }else{
            totalIncome += items[i].amount;
        }

    }

    totalProfit = totalIncome - totalExpense;
}

function printData() {

    document.getElementById("totalIncome").innerHTML = totalIncome + " Rs";
    document.getElementById("totalExpense").innerHTML = totalExpense + " Rs";
    document.getElementById("totalProfit").innerHTML = totalProfit + " Rs";

    let listData = "";

    for (let i = 0; i < items.length; i++) {

        let colorClass = items[i].type === "Loss" ? "red" : "green";

        listData += `
        <div class="list ${colorClass}">
            <span>${items[i].name}</span>
            <span>${items[i].amount} Rs</span>
        </div>`;
    }

    document.getElementById("listDetail").innerHTML = listData;
}