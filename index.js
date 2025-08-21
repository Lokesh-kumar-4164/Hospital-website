// import './common.css'

localStorage.setItem('lastUpdated'," ")

const doctorsListElement = document.querySelectorAll('.doctors-list');

doctorsListElement.forEach((e) => {
    e.addEventListener('click',function(){
        window.location.href = './bookAppointment/bookappointment.html'
    })
})

const novacareSurgery = document.querySelectorAll('.novacare-surgery')
novacareSurgery.forEach((e) => {
    e.addEventListener('click',function(){
        window.location.href = './smallPages/novacareSurgery.html'
    })
})

const hopsInIndia = document.querySelectorAll(".hosps-in-india")
hopsInIndia.forEach((e) => {
    e.addEventListener('click',function(){
        window.location.href = './smallPages/hospsInIndia.html'
    })
})

const buyMed = document.querySelectorAll(".buy-med")
buyMed.forEach((e) => {
    e.addEventListener('click',function(){
        window.location.href = './buyMedicine/buyMed-1st.html'
    })
})

const dermatology = document.querySelector('.dermatology')
dermatology.addEventListener('click',function(){
    localStorage.setItem('clicked-specialization',"dermatology")
    window.location.href = './specializations/specialization.html'
    
})

const cardiology = document.querySelector('.cardiology')
cardiology.addEventListener('click',function(){
    localStorage.setItem('clicked-specialization',"cardiology")
    window.location.href = './specializations/specialization.html'
    
})

const nephrology = document.querySelector('.nephrology')
nephrology.addEventListener('click',function(){
    localStorage.setItem('clicked-specialization',"nephrology")
    window.location.href = './specializations/specialization.html'  
})

const neurology = document.querySelector('.neurology')
neurology.addEventListener('click',function(){
    localStorage.setItem('clicked-specialization',"neurology")
    window.location.href = './specializations/specialization.html'
    
})

const urology = document.querySelector('.urology')
urology.addEventListener('click',function(){
    localStorage.setItem('clicked-specialization',"urology")
    window.location.href = './specializations/specialization.html'
    
})

const plasticSurgery = document.querySelector('.plastic-surgery')
plasticSurgery.addEventListener('click',function(){
    localStorage.setItem('clicked-specialization',"plastic-surgery")
    window.location.href = './specializations/specialization.html'
})

const docSearch = document.getElementById('doctor-search')
let doctorsAtFocus = []
const docListTemplate = document.querySelector('#doctor-list-template')
const docListContainer = document.querySelector("#list-on-focus")
const doctorsUrl = './jsonFiles/doctors-list.json'
 

fetch(doctorsUrl)
.then((res)=>{
    if(!res.ok)
        console.log("Error at fetching")
    return res.json()

}).then((data)=>{
    doctorsAtFocus =  data.doctors.map((doctor)=>{
        const divOfDoctor = docListTemplate.content.cloneNode(true).children[0]
        const imageInDiv = divOfDoctor.querySelector('img')
        const detailsName = divOfDoctor.querySelector('.details-doc > h1') 
        const detailsSp = divOfDoctor.querySelector('.details-doc > p')
        imageInDiv.src = doctor.imgSrc
        detailsName.textContent = doctor.dName
        detailsSp.textContent = doctor.specialization
        docListContainer.appendChild(divOfDoctor)
        
        return {name: doctor.dName,specialization: doctor.specialization, element: divOfDoctor,object:doctor}
    })
}).then((data) => {
    docSearch.addEventListener('input',(event)=>{
        const value = event.target.value.toLowerCase()
        doctorsAtFocus.forEach((doctor) => {
            const isVisible = doctor.name.toLowerCase().includes(value)
            doctor.element.classList.toggle("hidden",!isVisible)
        })
    })
    doctorsAtFocus.forEach((doctorData) => {
        const docObject = doctorData.object
        doctorData.element.addEventListener('click',() => {
            const objectToBeSentToLocalStorage = JSON.stringify(docObject)
            localStorage.setItem('selectedFromSearch',objectToBeSentToLocalStorage)
            localStorage.setItem('lastUpdated','selectedFromSearch')
            localStorage.removeItem('doctorChosen')
            window.location.href = './bookAppointment/doctorPage.html'
        })
    })
})

function eventToChangePage(doctorData){
    localStorage.setItem('selectedFromSearch',JSON.stringify(doctorData))
    window.location.href = './bookAppointment/doctorsPage.html'
}

const doctorUse = document.querySelector('[doctor-use]');
const adminUse = document.querySelector('[admin-use]');
const pharmacistUse = document.querySelector('[pharmacist-use]');
doctorUse.addEventListener('click',()=>{
    window.location.href = './users/doctor.html'
})
adminUse.addEventListener('click',()=>{
    window.location.href = './users/admin.html'
})
pharmacistUse.addEventListener('click',()=>{
    window.location.href = './users/pharmacist.html'
})


