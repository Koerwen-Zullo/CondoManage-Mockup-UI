function showAuthForm(type) {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const authSelection = document.getElementById("authSelection");

  if (type === "login") {
    signupForm.classList.add("d-none");
    loginForm.classList.remove("d-none");

    authSelection.textContent = "Login";
  } else {
    loginForm.classList.add("d-none");
    signupForm.classList.remove("d-none");

    authSelection.textContent = "Sign Up";
  }
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("show");
}

function setActive(event) {
  // Remove 'active' class from all links
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
  });

  // Add 'active' class to the clicked link
  event.currentTarget.classList.add("active");
}

const profileMenuButton = document.getElementById("profileMenuButton");

const profileMenuBubble = document.getElementById("profileMenuBubble");

profileMenuButton.addEventListener("click", () => {
  profileMenuBubble.classList.toggle("show");
});

function logout() {
  document.getElementById("logout");
  window.location.href = "welcomepage.html";
}
