const template = document.querySelector('#doctor-card-template')
const imageInCard = document.querySelector('.img-in-img-div')
const doctorCards = document.querySelector('.doctor-cards')

const loadingGif = document.querySelector("[loading-gif-container]")
const mainContainer = document.querySelector("#main-container");

window.onload = () => {
    loadingGif.classList.toggle("flex");
    loadingGif.classList.toggle('hidden')

    mainContainer.classList.toggle("hidden")
    mainContainer.classList.toggle('block')
}

fetch('../jsonFiles/doctors-list.json')
.then((res) => {
    if(!res.ok)
        throw Error("Unable to fetch data from json file")
    return res.json()
}).then((data)=>{
    for(const dat of data.doctors){
        const doctorCard = template.content.cloneNode(true).children[0]
        const pEdu = doctorCard.querySelector('.pEdu')
        const pReg = doctorCard.querySelector('.pReg')
        const pExp = doctorCard.querySelector('.pExp')
        const pLoc = doctorCard.querySelector('.pLoc')
        const pSpe = doctorCard.querySelector('.pSpe')
        const pName = doctorCard.querySelector('.p-name')
        const image  = doctorCard.querySelector('img')
        image.src = dat.imgSrc
        pName.textContent = dat.dName
        pEdu.textContent = dat.education
        pReg.textContent = dat.registrationNo
        pExp.textContent = dat.experience
        pLoc.textContent = dat.res
        pSpe.textContent = dat.specialization
        doctorCards.appendChild(doctorCard)
        doctorCard.addEventListener('click',function(event) {
            if(event.target.matches('.book-appointment-btn')){
                localStorage.setItem('doctorChosen',JSON.stringify(dat))
                localStorage.removeItem('selectedFromSearch')
                localStorage.setItem('lastUpdated','doctorChosen')
                window.location.href = './doctorPage.html'
            }
                
        })

    }
})