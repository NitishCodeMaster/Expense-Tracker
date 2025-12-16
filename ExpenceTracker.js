const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalAmountEl = document.querySelector(".total-amount");
const categoryFilter = document.getElementById("categoryFilter");

let expenses = [];

// Update total expense
function updateTotal() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalAmountEl.textContent = `₹${total.toFixed(2)}`;
}

// Render expenses
function renderExpenses(filter = "All") {
  expenseList.innerHTML = "";
  const filtered =
    filter === "All" ? expenses : expenses.filter((e) => e.category === filter);
  filtered.forEach((expense, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${expense.description} - ₹${expense.amount.toFixed(2)} (${
      expense.category
    })</span>
      <button class="delete-btn" data-index="${index}">Delete</button>
    `;
    expenseList.appendChild(li);
  });
}

// Add expense
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const description = document.getElementById("description").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  expenses.push({ description, amount, category });
  form.reset();
  updateTotal();
  renderExpenses(categoryFilter.value);
});

// Delete expense
expenseList.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const index = e.target.getAttribute("data-index");
    expenses.splice(index, 1);
    updateTotal();
    renderExpenses(categoryFilter.value);
  }
});

// Filter expenses
categoryFilter.addEventListener("change", () => {
  renderExpenses(categoryFilter.value);
});
