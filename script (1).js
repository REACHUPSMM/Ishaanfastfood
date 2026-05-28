// FIREBASE IMPORTS
import { initializeApp }
from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs
}
from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// FIREBASE CONFIG
const firebaseConfig = {

  apiKey:
  "AIzaSyD_KkOkx2GCa66x2NtHnQhqYd7ghnXFbMI",

  authDomain:
  "ishan-fast-food.firebaseapp.com",

  projectId:
  "ishan-fast-food",

  storageBucket:
  "ishan-fast-food.firebasestorage.app",

  messagingSenderId:
  "828058486077",

  appId:
  "1:828058486077:web:91d852251e0e2a44c9f154",

  measurementId:
  "G-0TT7C8NR5H"

};

// INITIALIZE FIREBASE
const app =
initializeApp(firebaseConfig);

const db =
getFirestore(app);

// VARIABLES
let expenses = [];

let currentReport = null;

// LOGIN
window.login = function(){

  let username =
  document.getElementById("username").value;

  let password =
  document.getElementById("password").value;

  if(
    username === "owner"
    &&
    password === "1234"
  ){

    hideAllPages();

    document
      .getElementById("homePage")
      .classList.remove("hidden");

  }
  else{

    alert("Invalid Login");

  }

};

// LOGOUT
window.logout = function(){

  hideAllPages();

  document
    .getElementById("loginPage")
    .classList.remove("hidden");

};

// OPEN CALCULATOR
window.openCalculator = function(){

  hideAllPages();

  document
    .getElementById("calculatorPage")
    .classList.remove("hidden");

};

// OPEN HISTORY
window.openHistory = async function(){

  hideAllPages();

  document
    .getElementById("historyPage")
    .classList.remove("hidden");

  let historyList =
  document.getElementById("historyList");

  historyList.innerHTML = "";

  const querySnapshot =
  await getDocs(
    collection(db, "reports")
  );

  querySnapshot.forEach((doc) => {

    let report = doc.data();

    historyList.innerHTML += `

      <div class="history-card">

        <strong>${report.date}</strong>

        <br><br>

        Profit : ₹${report.finalProfit}

      </div>

    `;

  });

};

// GO HOME
window.goHome = function(){

  hideAllPages();

  document
    .getElementById("homePage")
    .classList.remove("hidden");

};

// HIDE ALL
function hideAllPages(){

  document
    .getElementById("loginPage")
    .classList.add("hidden");

  document
    .getElementById("homePage")
    .classList.add("hidden");

  document
    .getElementById("calculatorPage")
    .classList.add("hidden");

  document
    .getElementById("resultPage")
    .classList.add("hidden");

  document
    .getElementById("historyPage")
    .classList.add("hidden");

}

// ADD EXPENSE
window.addExpense = function(){

  let name =
  document.getElementById("expenseName").value;

  let amount =
  parseFloat(
    document.getElementById("expenseAmount").value
  );

  let type =
  document.getElementById("expenseType").value;

  if(name === "" || isNaN(amount)){

    alert("Fill all fields");

    return;

  }

  expenses.push({
    name,
    amount,
    type
  });

  displayExpenses();

  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";

};

// DISPLAY EXPENSES
function displayExpenses(){

  let expenseList =
  document.getElementById("expenseList");

  expenseList.innerHTML = "";

  expenses.forEach((exp, index) => {

    expenseList.innerHTML += `

      <div class="expense-item">

        <strong>${exp.name}</strong>

        <br>

        ₹${exp.amount} - ${exp.type}

        <div class="action-buttons">

          <button
            class="edit-btn"
            onclick="editExpense(${index})"
          >
            Edit
          </button>

          <button
            class="delete-btn"
            onclick="deleteExpense(${index})"
          >
            Delete
          </button>

        </div>

      </div>

    `;

  });

}

// EDIT EXPENSE
window.editExpense = function(index){

  document.getElementById("expenseName").value =
  expenses[index].name;

  document.getElementById("expenseAmount").value =
  expenses[index].amount;

  document.getElementById("expenseType").value =
  expenses[index].type;

  expenses.splice(index,1);

  displayExpenses();

};

// DELETE EXPENSE
window.deleteExpense = function(index){

  expenses.splice(index,1);

  displayExpenses();

};

// CALCULATE
window.calculateProfit = function(){

  let customerSales =
  parseFloat(
    document.getElementById("salesAmount").value
  );

  if(isNaN(customerSales)){

    alert("Enter Sales");

    return;

  }

  let handCash = 0;
  let shopCash = 0;

  expenses.forEach(exp => {

    if(exp.type === "Hand Cash"){

      handCash += exp.amount;

    }
    else{

      shopCash += exp.amount;

    }

  });

  let actualSales =
  customerSales + shopCash;

  let finalProfit =
  actualSales -
  (shopCash + handCash);

  let today =
  new Date().toLocaleDateString();

  currentReport = {

    date: today,

    customerSales,

    actualSales,

    handCash,

    shopCash,

    finalProfit,

    expenses

  };

  hideAllPages();

  document
    .getElementById("resultPage")
    .classList.remove("hidden");

  document.getElementById("todayDate").innerHTML =
  today;

  let reportExpenses =
  document.getElementById("reportExpenses");

  reportExpenses.innerHTML = "";

  expenses.forEach(exp => {

    reportExpenses.innerHTML += `

      <div class="expense-item">

        ${exp.name} - ₹${exp.amount}

        <br>

        ${exp.type}

      </div>

    `;

  });

  document.getElementById("shopExpense").innerHTML =
  "Shop Expense : ₹" + shopCash;

  document.getElementById("handExpense").innerHTML =
  "Hand Cash Expense : ₹" + handCash;

  document.getElementById("customerSales").innerHTML =
  "Customer Sales : ₹" + customerSales;

  document.getElementById("actualSales").innerHTML =
  "Actual Sales : ₹" + actualSales;

  document.getElementById("finalProfit").innerHTML =
  "Final Profit : ₹" + finalProfit;

};

// SAVE REPORT
window.saveReport = async function(){

  await addDoc(
    collection(db, "reports"),
    currentReport
  );

  alert("Report Saved Online");

  expenses = [];

};

// SHOW LOGIN PAGE
document
.getElementById("loginPage")
.classList.remove("hidden");