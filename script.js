const form = document.querySelector("#transaction-form");
const title = document.querySelector("#transaction-title");
const amount = document.querySelector("#transaction-amount");
const btn = document.querySelector("#transaction-btn");
const transactionlist = document.querySelector("#transaction-list");

const balance = document.querySelector("#balance-amount")
const income = document.querySelector("#income-amount")
const expense = document.querySelector("#expense-amount")

let transactions=JSON.parse(localStorage.getItem("transactions")) || [];

form.addEventListener("submit",(e)=>{
e.preventDefault();

const titleValue = title.value;
const amountValue = Number(amount.value);
console.log(titleValue,amountValue,Date.now());

const transaction={
    id:Date.now(),
    title:titleValue,
    amount:amountValue
}
transactions.push(transaction);
saveData();

addTransaction(transaction);
updateValues();
title.value="";
amount.value="";

})


function addTransaction(transaction) {
    const li=document.createElement("li");
li.classList.add(
    transaction.amount > 0 ? "plus" :"minus"
)
li.innerHTML=`${transaction.title}
<span>${transaction.amount}</span>
<button class="delete-btn">x</button>
`;
transactionlist.appendChild(li);
const deleteBtn = li.querySelector(".delete-btn");
deleteBtn.addEventListener("click",()=>{
   transactions = transactions.filter(item=>item.id !==transaction.id);
    li.remove();
    updateValues()
    saveData();
})
}


function updateValues() {
    const amounts = transactions.map(transaction=>transaction.amount);
    const total = amounts.reduce((acc,item)=>acc+item,0);
    const incomeTotal = amounts.filter(item=>item > 0).reduce((acc,item)=>acc+item,0);
    const expenseTotal =  amounts.filter(item=>item < 0).reduce((acc,item)=>acc+item,0);

    balance.textContent=total;
    income.textContent=incomeTotal;
    expense.textContent=Math.abs(expenseTotal);
}

function saveData() {
    localStorage.setItem("transactions",JSON.stringify(transactions));
}
transactions.forEach(transaction => {
    addTransaction(transaction);
});
updateValues();