const userForm = document.getElementById("userForm");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const userId = document.getElementById("userId");
const registerBtn = document.getElementById("registerBtn");
const cancelBtn = document.getElementById("cancelBtn");
const userTableBody = document.getElementById("userTableBody");

let users = [];

try {
    users = JSON.parse(localStorage.getItem("users")) || [];
} catch (error) {
    console.error("Error parsing users from localStorage:", error);
}

let user = {
    uname: name.value,
    uemail: email.value,
    upassword: password.value,
    uid: userId.value
}

