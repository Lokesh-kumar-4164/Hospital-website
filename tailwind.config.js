/** @type {import('tailwindcss').Config} */
module.exports = {
  
  content: [
    '.src/index.html',
    '.src/bookAppointment/bookappointment.html', 
    './smallPages/novacareSurgery.html',
    './smallPages/hospsInIndia.html',
    '.src/buyMedicine/buyMed-1st.html',
    './bookAppointment/doctorPage.html',
    './specializations/specialization.html',
    './buyMedicine/login.html',
    './buyMedicine/signUp.html',
    './buyMedicine/productViewed.html',
    './buyMedicine/productViewed.jsx',
    './bookAppointment/bookappointment.js',
    './users/doctor.html',
    './users/pharmacist.html',
    './users/admin.html',
    './buyMedicine/ReactComponents/productContainer.jsx',
    './buyMedicine/productViewed.jsx',
    './app.js'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
