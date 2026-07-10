const add_btn = document.getElementById("add-btn");
add_btn.addEventListener("click", () => {
  const description = document.getElementById("description").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const type = document.getElementById("type").value;
  const date = document.getElementById("date").value;

  if (description === "") {
    showToast("Description is required!", "error");
    return;
  }
  if (amount <= 0 || isNaN(amount)) {
    showToast("Enter a valid amount!", "error");
    return;
  }
  if (type === "") {
    showToast("Select transaction type!", "error");
    return;
  }
  if (date === "") {
    showToast("Select a date!", "error");
    return;
  }

  addTransaction({
    description: description,
    amount: amount,
    type: type.toLowerCase(),
    category: category,
    date: date,
  });

  document.getElementById("description").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";
  document.getElementById("type").value = "";
  document.getElementById("date").value = "";

  showToast("Transaction Added!", "success");
});

function showToast(message, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = "";
  toast.classList.add(type);
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
