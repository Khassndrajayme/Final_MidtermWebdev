const API_URL = "http://127.0.0.1:8000";

// signup para authentication
async function signupUser() {
  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (username === "" || email === "" || password === "") {
    alert("Please fill in all fields.");
    return;
  }

  try {
    const response = await axios.post(`${API_URL}/auth/signup`, {
      username: username,
      email: email,
      password: password
    });

    if (response.data.error) {
      alert(response.data.error);
    } else {
      localStorage.setItem("user_id", response.data.user_id);
      localStorage.setItem("username", response.data.username);
      document.getElementById("enterArea").innerHTML =
        "<p>Welcome, " + response.data.username + "!</p>" +
        '<a class="enter-btn" href="../index.html">CONTINUE</a>';
    }
  } catch (error) {
    console.error("Signup error:", error);
    alert("Could not connect to server.");
  }
}

// login saur like authentication
async function loginUser() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username === "" || password === "") {
    alert("Please enter your username and password.");
    return;
  }

  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      username: username,
      password: password
    });

    if (response.data.error) {
      alert(response.data.error);
    } else {
      localStorage.setItem("user_id", response.data.user_id);
      localStorage.setItem("username", response.data.username);
      document.getElementById("enterArea").innerHTML =
        "<p>Welcome back, " + response.data.username + "!</p>" +
        '<a class="enter-btn" href="../index.html">CONTINUE</a>';
    }
  } catch (error) {
    console.error("Login error:", error);
    alert("Could not connect to server.");
  }
}

// pang logout sa user
function logoutUser() {
  localStorage.removeItem("user_id");
  localStorage.removeItem("username");
  window.location.href = "login.html";
}

// mag load sa feed na post
async function loadPosts() {
  let feedList = document.getElementById("feedList");
  if (!feedList) return;

  try {
    const response = await axios.get(`${API_URL}/posts/`);
    let posts = response.data;
    let currentUserId = localStorage.getItem("user_id");
    let html = "";

    for (let i = 0; i < posts.length; i++) {
      let post = posts[i];
      html += `
        <div class="feed-card">
          <img src="../assets/img/feed1.png" class="feed-img">
          <div class="feed-content">
            <div class="feed-header">
              <div class="feed-avatar"></div>
              <p class="feed-name">${post.username}</p>
            </div>
            <p class="feed-text">${post.content}</p>
            ${String(post.user_id) === currentUserId
              ? `<button class="small-btn" onclick="deletePost(${post.id})">Delete</button>`
              : ""}
          </div>
        </div>
      `;
    }
    feedList.innerHTML = html;
  } catch (error) {
    console.error("Error fetching posts:", error);
  }
}

// mag create post
async function createPost() {
  let content = document.getElementById("postContent").value;
  let userId = localStorage.getItem("user_id");

  if (!userId) {
    alert("Please login first!");
    return;
  }
  if (content === "") {
    alert("Write something first!");
    return;
  }

  try {
    await axios.post(`${API_URL}/posts/`, {
      content: content,
      user_id: Number(userId)
    });
    document.getElementById("postContent").value = "";
    loadPosts();
  } catch (error) {
    console.error("Error creating post:", error);
  }
}

// mag delete sa post mao ning Authorization ang backend na mag check sa user_id
async function deletePost(postId) {
  let userId = localStorage.getItem("user_id");
  try {
    const response = await axios.delete(`${API_URL}/posts/${postId}/${userId}`);
    if (response.data.error) {
      alert(response.data.error);
    } else {
      loadPosts();
    }
  } catch (error) {
    console.error("Error deleting post:", error);
  }
}

// Forgot Password? button
const forgotPassword = () => {
  alert("Please message Khassy to reset your password.");
};