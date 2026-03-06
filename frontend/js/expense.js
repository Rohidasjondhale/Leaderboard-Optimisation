async function addExpense(event){

    event.preventDefault();

    const amount = document.getElementById('amount').value;
    const description = document.getElementById('description').value;
    const category = document.getElementById('category').value;

    const token = localStorage.getItem('token');

    const res = await fetch('http://localhost:3000/expense/add-expense',{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'Authorization': token
        },
        body:JSON.stringify({amount,description,category})
    });

    const data = await res.json();

    showExpense(data.expense);
}


function showExpense(expense){

    const parent = document.getElementById('list');

    const li = document.createElement('li');

    li.innerHTML =
    `${expense.amount} - ${expense.description} - ${expense.category}
    <button onclick="deleteExpense(${expense.id})">Delete</button>`;

    parent.appendChild(li);
}


async function getExpenses(){

    const token = localStorage.getItem('token');

    const res = await fetch('http://localhost:3000/expense/get-expense',{
        headers:{
            'Authorization': token
        }
    });

    const data = await res.json();

    data.expenses.forEach(expense=>{
        showExpense(expense);
    });
}


async function deleteExpense(id){

    const token = localStorage.getItem('token');

    await fetch(`http://localhost:3000/expense/delete-expense/${id}`,{
        method:'DELETE',
        headers:{
            'Authorization': token
        }
    });

    location.reload();
}

window.onload = getExpenses;
