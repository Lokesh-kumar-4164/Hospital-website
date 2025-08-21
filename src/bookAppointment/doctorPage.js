import QrCreator from "qr-creator";
const fromBookAppointment = JSON.parse(localStorage.getItem('doctorChosen'))
const fromIndexFile = JSON.parse(localStorage.getItem('selectedFromSearch'))
const lastUpdated = localStorage.getItem('lastUpdated')
let docData;

    
 if(lastUpdated === 'selectedFromSearch'){
    docData = fromIndexFile
}else{
    docData = fromBookAppointment
}


const detailsCarrier = document.querySelector('.details-carrier')
const docDescription = document.querySelector('.doc-description')
const docSplizn = document.querySelector('.doctor-specialization')
const docName = document.querySelector('.doctor-name')
const docImage = document.querySelector('.doc-img')
try{
docDescription.textContent = `Hi I am doctor ${docData.dName} from ${docData.res}. I am working in ${docData.specialization} from past ${docData.experience}`
}catch(e){
    console.log("Json object not created well")
}

docImage.src = docData.imgSrc
docName.textContent = `${docData.dName}`
docSplizn.textContent = `${docData.specialization}`

//dealing with payment div
const paymentDiv = document.getElementById("payment-popup")
const paymentDoneBtn = document.getElementById('payment-done-btn')
paymentDoneBtn.addEventListener('click',() => {
    popupDiv.classList.toggle("hidden");
    popupDiv.classList.toggle("flex");
    paymentDiv.classList.toggle("hidden");
    paymentDiv.classList.toggle("flex");
})

const loadingGif = document.querySelector("[loading-gif-container]")
const mainContainer = document.querySelector("#main-container");

window.onload = () => {
    loadingGif.classList.toggle("flex");
    loadingGif.classList.toggle('hidden')

    mainContainer.classList.toggle("hidden")
    mainContainer.classList.toggle('block')
}

// dealing with qrDiv

const qrDiv = document.getElementById('qr-div')

const popupDiv = document.querySelector('#popup-qr')
const bookBtn = document.getElementById('btn')
const userName = document.getElementById('user-name')
const userPhno = document.getElementById('user-phno')
const userEmail = document.getElementById('user-email')
const userAge = document.getElementById('user-age')
const userTime = document.getElementById('select-in-doctor-page')
const doneBtn = document.getElementById('done-btn')
let userObject

bookBtn.addEventListener('click', (event) => {
    event.preventDefault()
    // if(!userPhno.value || !userAge.value || !selectedBranch.value || !userEmail.value || !userName.value || !userTime.value) 
    //     alert("Please valid values")
    // else
     {
    userObject = {
        name:userName.value,
        phno:userPhno.value,
        email:userEmail.value,
        age:userAge.value,
        time:userTime.value,
    }
    mainContainer.classList.toggle("blur-xl")
    paymentDiv.classList.toggle("hidden") 
    paymentDiv.classList.toggle("flex")
    QrCreator.render({
        text:JSON.stringify(userObject),
        radius:0.5,
        ecLevel:'H',
        fill:'#000000',
        background:null,
        size: 150
    },qrDiv)
}
})

doneBtn.addEventListener('click', () => {
    mainContainer.classList.toggle("blur-xl")
    popupDiv.classList.toggle("hidden") 
    popupDiv.classList.toggle("flex")
    qrDiv.innerHTML = ""
})






    
    
