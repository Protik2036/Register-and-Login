// Switch Forms
function showRegister() {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
}

// Get users
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Save users
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Display Users
function displayUsers() {
    let users = getUsers();
    let table = document.querySelector("#userTable tbody");
    table.innerHTML = "";

    users.forEach(user => {
        table.innerHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.username}</td>
            </tr>
        `;
    });
}

// Register
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let username = document.getElementById("registerUsername").value;
    let password = document.getElementById("registerPassword").value;

    let users = getUsers();

    // Check duplicate
    if (users.find(u => u.username === username)) {
        alert("Username already exists!");
        return;
    }

    let user = { name, email, username, password };

    users.push(user);
    saveUsers(users);

    displayUsers(); // update table

    alert("Registration Successful!");
    showLogin();
});

// Login
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    let users = getUsers();

    let valid = users.find(u => u.username === username && u.password === password);

    if (valid) {
        alert("Welcome " + valid.name);
    } else {
        alert("Invalid login!");
    }
});

// Load data on start
window.onload = displayUsers;