// Query selectors for login elements
const detailsForm = document.querySelector('[details-form]');
const loginBtn = document.querySelector('[login-btn]');
const loginCoverDiv = document.querySelector('#login-cover-div');

// Query selectors for dashboard elements
const adminDashboard = document.querySelector('#admin-dashboard');
const logoutBtn = document.querySelector('#logout-btn');

// Navigation buttons
const manageUsersBtn = document.querySelector('#manage-users-btn');
const manageDoctorsBtn = document.querySelector('#manage-doctors-btn');
const updateHospitalBtn = document.querySelector('#update-hospital-btn');

// Content sections
const manageUsersSection = document.querySelector('#manage-users-section');
const manageDoctorsSection = document.querySelector('#manage-doctors-section');
const updateHospitalSection = document.querySelector('#update-hospital-section');

// Dummy admin credentials
let objectOfAdmins = {
    "lokesh@gmail.com": "selab",
    "dheeraj@gmail.com": "selab"

};

loginBtn.addEventListener('click', (event) => {
    event.preventDefault();

    let formData = new FormData(detailsForm);
    let email = formData.get("email");
    let password = formData.get("password");

    if (email in objectOfAdmins && objectOfAdmins[email] === password) {
        alert("Login successful!");
        // Hide login screen and show dashboard
        loginCoverDiv.classList.add("hidden");
        adminDashboard.classList.remove("hidden");

        // Show default section: Manage Users
        showSection(manageUsersSection);
    } else {
        alert("Invalid email or password!");
    }
});

logoutBtn.addEventListener('click', () => {
    adminDashboard.classList.add("hidden");
    loginCoverDiv.classList.remove("hidden");
});

// Function to hide all admin sections and show the selected one
function showSection(sectionToShow) {
    manageUsersSection.classList.add("hidden");
    manageDoctorsSection.classList.add("hidden");
    updateHospitalSection.classList.add("hidden");

    sectionToShow.classList.remove("hidden");
}

// Navigation event listeners
manageUsersBtn.addEventListener('click', () => {
    showSection(manageUsersSection);
});

manageDoctorsBtn.addEventListener('click', () => {
    showSection(manageDoctorsSection);
});

updateHospitalBtn.addEventListener('click', () => {
    showSection(updateHospitalSection);
});

// Handle update hospital info button click
const updateHospitalInfoBtn = document.querySelector('#update-hospital-info-btn');
updateHospitalInfoBtn.addEventListener('click', () => {
    let hospitalName = document.querySelector('#hospital-name').value;
    let hospitalAddress = document.querySelector('#hospital-address').value;
    let hospitalContact = document.querySelector('#hospital-contact').value;

    if (hospitalName && hospitalAddress && hospitalContact) {
        alert(`Hospital Info Updated:
Name: ${hospitalName}
Address: ${hospitalAddress}
Contact: ${hospitalContact}`);
        // Optionally, clear the form fields
        document.querySelector('#hospital-name').value = "";
        document.querySelector('#hospital-address').value = "";
        document.querySelector('#hospital-contact').value = "";
    } else {
        alert("Please fill in all fields.");
    }
});
