const transactionsList = document.getElementById("transactions-list");

const overlay = document.getElementById("confirm-overlay");
const confirmBtn = document.getElementById("confirm-btn");
const cancelBtn = document.getElementById("cancel-btn");

let transactionToDelete = null;

function showDeletePopup(id) {
  transactionToDelete = id;
  overlay.classList.add("show");
}

cancelBtn.addEventListener("click", () => {
  transactionToDelete = null;
  overlay.classList.remove("show");
});

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    transactionToDelete = null;
    overlay.classList.remove("show");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    transactionToDelete = null;
    overlay.classList.remove("show");
  }
});

confirmBtn.addEventListener("click", () => {
  if (transactionToDelete !== null) {
    deleteTransaction(transactionToDelete);
  }

  transactionToDelete = null;
  overlay.classList.remove("show");

  renderTransactions();
});

function renderTransactions() {
  transactionsList.innerHTML = "";

  const transactions = getTransactions().slice().reverse();

  if (transactions.length === 0) {
    const empty = document.createElement("div");
    empty.classList.add("empty-history");
    empty.textContent = "No transactions found.";

    transactionsList.appendChild(empty);
    return;
  }

  transactions.forEach((transaction) => {
    const row = document.createElement("div");
    row.classList.add("transaction-row");

    const left = document.createElement("div");
    left.classList.add("transaction-left");

    const description = document.createElement("div");
    description.classList.add("transaction-name");
    description.textContent = transaction.description;

    const info = document.createElement("div");
    info.classList.add("transaction-info");
    info.textContent = `${transaction.category} • ${transaction.date}`;

    left.appendChild(description);
    left.appendChild(info);

    const right = document.createElement("div");
    right.classList.add("transaction-right");

    const amount = document.createElement("div");
    amount.classList.add(
      transaction.type === "income"
        ? "transaction-income"
        : "transaction-expense"
    );

    amount.textContent =
      `${transaction.type === "income" ? "+" : "-"}₹${transaction.amount}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      showDeletePopup(transaction.id);
    });

    right.appendChild(amount);
    right.appendChild(deleteBtn);

    row.appendChild(left);
    row.appendChild(right);

    transactionsList.appendChild(row);
  });
}

renderTransactions();