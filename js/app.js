function checkAccess(requiredRole) {
  const userRole = sessionStorage.getItem("userRole");
  if (!userRole || userRole !== requiredRole) {
    alert("Access Denied! Please login first.");
    window.location.href = "login.html";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const role = document.getElementById("role").value;
      sessionStorage.setItem("userRole", role);

      // Redirect based on selected value
      if (role === "director") {
        window.location.href = "director.html";
      } else if (role === "manager") {
        window.location.href = "manager.html";
      } else if (role === "agent") {
        window.location.href = "agent.html";
      } else {
        alert("Please select a valid role.");
      }
    });
  }
});

// Add this inside your existing document.addEventListener in app.js
const sidebarLinks = document.querySelectorAll('.sidebar a');
sidebarLinks.forEach(link => {
    link.addEventListener('click', function() {
        sidebarLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});
