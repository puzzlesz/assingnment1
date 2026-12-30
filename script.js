const userForm = document.getElementById("userForm");
const userIdInput = document.getElementById("userId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const registerBtn = document.getElementById("registerBtn");
const cancelBtn = document.getElementById("cancelBtn");
const userTableBody = document.getElementById("userTableBody");

let users = [];

try {
    users = JSON.parse(localStorage.getItem("users")) || [];
} catch (error) {
    console.error("Unable to load users:", error);
    users = [];
}


// CREATE AND UPDATE
userForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const username = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Basic validation
    if (!username || !email) {
        alert("Please fill in all required fields.");
        return;
    }

    // Check duplicate email
    const duplicateEmail = users.some(user =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.id !== Number(userIdInput.value)
    );

    if (duplicateEmail) {
        alert("This email is already registered.");
        return;
    }

    // CREATE
    if (userIdInput.value === "") {

        const newUser = {
            id: Date.now(),
            username: username,
            email: email
        };

        users.push(newUser);

        alert("User registered successfully!");

    }

    // UPDATE
    else {

        const id = Number(userIdInput.value);

        users = users.map(user => {

            if (user.id === id) {
                return {
                    ...user,
                    username: username,
                    email: email
                };
            }

            return user;
        });

        alert("User updated successfully!");
    }

    saveUsers();
    displayUsers();
    resetForm();

});


// READ
function displayUsers() {

    userTableBody.innerHTML = "";

    users.forEach(user => {

        const row = document.createElement("tr");

        // Username
        const nameCell = document.createElement("td");
        nameCell.textContent = user.username;
        row.appendChild(nameCell);

        // Email
        const emailCell = document.createElement("td");
        emailCell.textContent = user.email;
        row.appendChild(emailCell);

        // Action buttons
        const actionCell = document.createElement("td");

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "editBtn";

        editBtn.addEventListener("click", function () {
            editUser(user.id);
        });

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "deleteBtn";

        deleteBtn.addEventListener("click", function () {
            deleteUser(user.id);
        });

        actionCell.appendChild(editBtn);
        actionCell.appendChild(deleteBtn);

        row.appendChild(actionCell);

        userTableBody.appendChild(row);

    });

}


// UPDATE
function editUser(id) {

    const user = users.find(user => user.id === id);

    if (!user) {
        return;
    }

    userIdInput.value = user.id;

    nameInput.value = user.username;
    emailInput.value = user.email;

    // Password is not stored
    passwordInput.value = "";
    passwordInput.required = false;

    registerBtn.textContent = "Update User";
    cancelBtn.hidden = false;

    nameInput.focus();
}


// DELETE
function deleteUser(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
        return;
    }

    users = users.filter(user => user.id !== id);

    saveUsers();
    displayUsers();

    if (Number(userIdInput.value) === id) {
        resetForm();
    }

}


// SAVE DATA
function saveUsers() {

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

}


// RESET FORM
function resetForm() {

    userForm.reset();

    userIdInput.value = "";

    passwordInput.required = true;

    registerBtn.textContent = "Register";
    cancelBtn.hidden = true;

}


// CANCEL EDIT
cancelBtn.addEventListener("click", function () {
    resetForm();
});


// INITIAL DISPLAY
displayUsers();
