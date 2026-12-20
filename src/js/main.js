// ENTER APP button 
// greeting is the argument: "Welcome back, " for login,
// "Welcome chuchuchu " for signup.
function enterApp(greeting) {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username === "") {
    alert("Please enter your username.");
  } else if (password === "") {
    alert("Please enter your password.");
  } else {
    // Replace the button with a welcome message and link sa app
    document.getElementById("enterArea").innerHTML =
      "<p>" + greeting + username + "!</p>" +
      '<a class="enter-btn" href="../index.html">CONTINUE</a>';
  }
}


// Forgot Password? button
const forgotPassword = () => {
  alert("Please message Khassy to reset your password.");
};