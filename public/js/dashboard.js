const balance = getBalance();
const income = getTotalIncome();
const expense = getTotalExpenses();

document.getElementById("income-score").textContent = "₹" + income;
document.getElementById("balance-score").textContent = "₹" + balance;
document.getElementById("expense-score").textContent = "₹" + expense;

const transactions = getTransactions();
const recent = transactions.slice(-5).reverse();

const trans_box = document.getElementById("recent-trans");

recent.forEach((transaction) => {
  const row = document.createElement("div");
  row.classList.add("transaction-row");

  const name = document.createElement("div");
  name.classList.add("transaction-name");
  name.textContent = transaction.description;

  const date = document.createElement("div");
  date.classList.add("transaction-date");
  date.textContent = transaction.date;

  const amount = document.createElement("div");
  if (transaction.type === "income") {
    amount.classList.add("transaction-income");
  } else {
    amount.classList.add("transaction-expense");
  }
  amount.textContent =
    (transaction.type === "income" ? "+" : "-") + "₹" + transaction.amount;

  row.appendChild(name);
  row.appendChild(date);
  row.appendChild(amount);

  trans_box.appendChild(row);
});
