// Query selectors for login elements
const detailsForm = document.querySelector('[details-form]');
const loginBtn = document.querySelector('[login-btn]');
const loginCoverDiv = document.querySelector('#login-cover-div');

// Query selectors for dashboard elements
const pharmacistDashboard = document.querySelector('#pharmacist-dashboard');
const pharmacistNameDisplay = document.querySelector('#pharmacist-name');
const logoutBtn = document.querySelector('#logout-btn');

// Navigation button
const manageOrdersBtn = document.querySelector('#manage-orders-btn');

// Content section
const manageOrdersSection = document.querySelector('#manage-orders-section');

// Dummy pharmacist credentials
let objectOfPharmacists = {
  "lokesh@gmail.com": "selab"
};

loginBtn.addEventListener('click', (event) => {
  event.preventDefault();

  let formData = new FormData(detailsForm);
  let email = formData.get("email");
  let password = formData.get("password");

  if (email in objectOfPharmacists && objectOfPharmacists[email] === password) {
    alert("Login successful!");
    // Hide login and show dashboard
    loginCoverDiv.classList.add("hidden");
    pharmacistDashboard.classList.remove("hidden");
    // Display pharmacist name (using email prefix)
    pharmacistNameDisplay.innerText = email.split("@")[0];

    // Show the Manage Orders section by default
    showSection(manageOrdersSection);
  } else {
    alert("Invalid email or password!");
  }
});

logoutBtn.addEventListener('click', () => {
  pharmacistDashboard.classList.add("hidden");
  loginCoverDiv.classList.remove("hidden");
});

// Function to show only the selected section (only one section in this case)
function showSection(sectionToShow) {
  sectionToShow.classList.remove("hidden");
}

// Navigation event listener for managing orders
manageOrdersBtn.addEventListener('click', () => {
  showSection(manageOrdersSection);
});
