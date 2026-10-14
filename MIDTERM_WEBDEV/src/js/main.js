
document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname;

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const isAuthPage = currentPath.includes("login.html") || currentPath.includes("signup.html");

  if (!isLoggedIn && !isAuthPage) {
     const loginPath = currentPath.endsWith("index.html") || currentPath === "/" ? "pages/login.html" : "login.html";
    window.location.href = loginPath;
  }

  const loginBtn = document.getElementById("loginBtn");
  if (loginBtn) {
    loginBtn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "../index.html";
    });
  }

    const signupBtn = document.getElementById("signupBtn");
  if (signupBtn) {
    signupBtn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "../index.html";
    });
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("isLoggedIn");
      window.location.href = "login.html";
    });
  }
});