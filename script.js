let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
    let title = document.getElementById("title").value;
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if (!title || !amount || !category || !date) {
        alert("Please fill all fields");
        return;
    }

    expenses.push({
        title,
        amount: Number(amount),
        category,
        date
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));
    clearForm();
    displayExpenses();
}

function displayExpenses() {
    let list = document.getElementById("expenseList");
    list.innerHTML = "";
    let total = 0;

    expenses.forEach((exp, index) => {
        total += exp.amount;

        list.innerHTML += `
            <tr>
                <td>${exp.title}</td>
                <td>₹${exp.amount}</td>
                <td>${exp.category}</td>
                <td>${exp.date}</td>
                <td>
                    <button class="delete" onclick="deleteExpense(${index})">Delete</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("total").innerText = total;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
}

function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";
}

displayExpenses();
