document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (savedUser && savedUser.username === username && savedUser.password === password) {
    localStorage.setItem("loggedInUser", username);
    window.location.href = "kirish.html";
  } else {
    alert("Login yoki parol noto‘g‘ri!");
  }
});

