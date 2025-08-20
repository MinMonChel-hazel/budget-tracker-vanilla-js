localStorage.getItem('expenseList');

const expenseForm = document.getElementById('expense-form');
const expenseList = JSON.parse(localStorage.getItem('expenseList')) || [];

displayExpenses(); // Show expenses from localStorage on page load

expenseForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const expenseName = document.getElementById('expense-name').value.trim();
    const expenseAmount = document.getElementById('expense-amount').value.trim();
    const expenseCategory = document.getElementById('expense-category').value.trim();
    const expenseDate = document.getElementById('expense-date').value.trim();

    // Error message elements
    const errorName = document.getElementById('error-expense-name');
    const errorAmount = document.getElementById('error-expense-amount');
    const errorCategory = document.getElementById('error-expense-category');
    const errorDate = document.getElementById('error-expense-date');

    let hasError = false;

    // Reset all error messages
    errorName.textContent = '';
    errorName.style.display = 'none';
    errorAmount.textContent = '';
    errorAmount.style.display = 'none';
    errorCategory.textContent = '';
    errorCategory.style.display = 'none';
    errorDate.textContent = '';
    errorDate.style.display = 'none';

    if (!expenseName) {
        errorName.textContent = "Please fill the expense name.";
        errorName.style.display = 'block';
        errorName.style.marginBottom = '15px';
        hasError = true;
    }
    if (!expenseAmount) {
        errorAmount.textContent = "Please fill the expense amount.";
        errorAmount.style.display = 'block';
        errorAmount.style.marginBottom = '15px';
        hasError = true;
    }
    if (!expenseCategory) {
        errorCategory.textContent = "Please select the expense category.";
        errorCategory.style.display = 'block';
        errorCategory.style.marginBottom = '15px';
        hasError = true;
    }
    if (!expenseDate) {
        errorDate.textContent = "Please select the expense date.";
        errorDate.style.display = 'block';
        errorDate.style.marginBottom = '15px';
        hasError = true;
    }

    if (hasError) {
        return;
    }

    const expense = {
        date: expenseDate,
        name: expenseName,
        amount: expenseAmount,
        category: expenseCategory
    }

    expenseList.push(expense);
    localStorage.setItem('expenseList', JSON.stringify(expenseList));
    expenseForm.reset();
    displayExpenses();
});

function displayExpenses(){
    const expenseListItems = document.getElementById('expense-list-items');
    expenseListItems.innerHTML = '';

    expenseList.forEach((expense, index) => {
        const dateValue = expense.date ? expense.date : 'N/A';
        expenseListItems.innerHTML += `
        <tr>
            <td>${dateValue}</td>
            <td>${expense.name}</td>
            <td>${expense.amount}</td>
            <td>${expense.category}</td>
            <td>
                <button onclick="editExpense(${index})">Edit</button>
                <button onclick="deleteExpense(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

window.deleteExpense = function(index) {
    if (confirm('Are you sure you want to delete this expense?')) {
        expenseList.splice(index, 1);
        localStorage.setItem('expenseList', JSON.stringify(expenseList));
        displayExpenses();
    }
}

window.editExpense = function(index) {
    const expense = expenseList[index];
    const newName = prompt('Edit expense name:', expense.name);
    if (newName === null) return; // Cancelled
    const newAmount = prompt('Edit expense amount:', expense.amount);
    if (newAmount === null) return;
    const newCategory = prompt('Edit expense category:', expense.category);
    if (newCategory === null) return;
    if (confirm('Are you sure you want to save changes?')) {
        expenseList[index] = {
            name: newName,
            amount: newAmount,
            category: newCategory
        };
        localStorage.setItem('expenseList', JSON.stringify(expenseList));
        displayExpenses();
    }
}
