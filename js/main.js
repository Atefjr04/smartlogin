
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}


function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}


// register

function register() {
  let name = document.getElementById("regName").value.trim();
  let email = document.getElementById("regEmail").value.trim();
  let password = document.getElementById("regPassword").value.trim();

  console.log("Registering:", name, email, password);

  if (!name || !email || !password) {
    console.log(" Please fill all fields");
    return;
  }

  let users = getUsers();

  
  let exists = users.find(u => u.email === email);
  if (exists) {
    console.log(" Email already registered");
    return;
  }

  users.push({ name, email, password });
  saveUsers(users);

  console.log(" Registration successful!");
  window.location.href = "login.html";
}


// login
function login() {
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value.trim();

  console.log("Trying login with:", email, password);

  let users = getUsers();

  let user = users.find(u => u.email === email && u.password === password);

  if (user) {
    console.log(" Login successful for:", user.name);
    localStorage.setItem("loggedUser", JSON.stringify(user));
    window.location.href = "home.html";
  } else {
    console.log(" Incorrect email or password");
  }
}

// home
if (window.location.pathname.endsWith("home.html")) {
  let user = JSON.parse(localStorage.getItem("loggedUser"));
  if (!user) {
    console.log("🚫 No user logged in, redirecting to login...");
    window.location.href = "login.html";
  } else {
    console.log("👋 Welcome", user.name);
    document.getElementById("welcomeMsg").textContent = `Welcome ${user.name}`;
  }
}

// logout
function logout() {
  console.log("👋 Logging out...");
  localStorage.removeItem("loggedUser");
  window.location.href = "login.html";
}
