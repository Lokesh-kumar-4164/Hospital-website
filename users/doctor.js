// Query Selectors for Login Elements
const detailsForm = document.querySelector('[details-form]');
const loginBtn = document.querySelector('[login-btn]');
const loginDiv = document.querySelector('#login-div');
const loginCoverDiv = document.querySelector('#login-cover-div');

// Query Selectors for Dashboard Elements
const doctorDashboard = document.querySelector('#doctor-dashboard');
const doctorNameDisplay = document.querySelector('#doctor-name');
const logoutBtn = document.querySelector('#logout-btn');

// Navigation Buttons
const seeAppointmentsBtn = document.querySelector('#see-appointments-btn');
const approveAppointmentsBtn = document.querySelector('#approve-appointments-btn');
const updateAppointmentsBtn = document.querySelector('#update-appointments-btn');

// Content Sections
const seeAppointmentsSection = document.querySelector('#see-appointments-section');
const approveAppointmentsSection = document.querySelector('#approve-appointments-section');
const updateAppointmentsSection = document.querySelector('#update-appointments-section');

// Dummy doctor credentials
let objectOfDoctors = {
    "lokesh@gmail.com": "selab",
    "dheeraj@gmail.com": "selab",
};

loginBtn.addEventListener('click', (event) => {
    event.preventDefault();
    
    let formData = new FormData(detailsForm);
    let email = formData.get("email");
    let password = formData.get("password");

    if (email in objectOfDoctors && objectOfDoctors[email] === password) {
        alert("Login successful!");

        // Hide login screen and show dashboard
        loginCoverDiv.classList.add("hidden");
        doctorDashboard.classList.remove("hidden");

        // Display doctor's name (using email prefix)
        doctorNameDisplay.innerText = email.split("@")[0];

        // Show the default section (See Appointments)
        showSection(seeAppointmentsSection);
    } else {
        alert("Invalid email or password!");
    }
});

// Logout functionality
logoutBtn.addEventListener('click', () => {
    doctorDashboard.classList.add("hidden");
    loginCoverDiv.classList.remove("hidden");
});

// Function to hide all sections and display the selected one
function showSection(sectionToShow) {
    // Hide all sections
    seeAppointmentsSection.classList.add("hidden");
    approveAppointmentsSection.classList.add("hidden");
    updateAppointmentsSection.classList.add("hidden");

    // Show the selected section
    sectionToShow.classList.remove("hidden");
}

// Navigation button event listeners
seeAppointmentsBtn.addEventListener('click', () => {
    showSection(seeAppointmentsSection);
});

approveAppointmentsBtn.addEventListener('click', () => {
    showSection(approveAppointmentsSection);
});

updateAppointmentsBtn.addEventListener('click', () => {
    showSection(updateAppointmentsSection);
});

// Optional: Handle update appointment button click
const updateAppointmentBtn = document.querySelector('#update-appointment-btn');
updateAppointmentBtn.addEventListener('click', () => {
    // Dummy update process. In a real app, you'll need to connect to your backend.
    let appointmentId = document.querySelector('#appointment-id').value;
    let newTime = document.querySelector('#appointment-time').value;

    if (appointmentId && newTime) {
        alert(`Appointment ${appointmentId} updated to ${newTime}`);
        // Reset the form fields
        document.querySelector('#appointment-id').value = "";
        document.querySelector('#appointment-time').value = "";
    } else {
        alert("Please fill in all fields.");
    }
});
