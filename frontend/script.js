// =======================
// NAVIGATION
// =======================
function goToDashboard() {
  window.location.href = "dashboard.html";
}


// =======================
// REGISTER USER
// =======================
async function registerUser(event) {
  event.preventDefault();

  const username = document.querySelector('input[name="username"]').value;
  const email = document.querySelector('input[name="email"]').value;
  const password = document.querySelector('input[name="password"]').value;

  const res = await fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, email, password })
  });

  const data = await res.json();
  alert(data.message);
}


// =======================
// LOGIN USER
// =======================
async function loginUser(event) {
  event.preventDefault();

  const email = document.querySelector('input[name="email"]').value;
  const password = document.querySelector('input[name="password"]').value;

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    alert("Login Successful");
    window.location.href = "dashboard.html";
  } else {
    alert(data.message);
  }
}


// =======================
// CREATE POST
// =======================
async function createPost(event) {
  event.preventDefault();

  const title = document.querySelector('input[name="title"]').value;
  const content = document.querySelector('textarea[name="content"]').value;
  const author = document.querySelector('input[name="author"]').value;

  const res = await fetch("http://localhost:5000/api/posts/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, content, author })
  });

  const data = await res.json();
  alert(data.message);
}


// =======================
// ADD COMMENT
// =======================
async function addComment(event) {
  event.preventDefault();

  const text = document.querySelector('input[name="comment"]').value;
  const postId = document.querySelector('input[name="postId"]').value;

  const res = await fetch("http://localhost:5000/api/comments/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text, postId })
  });

  const data = await res.json();
  alert(data.message);
}