function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("https://taskmaster-backend-9ggm.onrender.com/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    window.location.href = "index.html";
  });
}


//login function
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("https://taskmaster-backend-9ggm.onrender.com/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    console.log(data);

    if (data.userId) {
      localStorage.setItem("userId", data.userId); // 🔥 save user
      window.location.href = "dashboard.html"; // 🔥 redirect
    } else {
      alert("Invalid login");
    }
  });
}