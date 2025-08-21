let clickedSpecialization = localStorage.getItem('clicked-specialization')
let descriptionOfSpecialization ;
if (clickedSpecialization === "dermatology"){
    clickedSpecialization = "dermatology"
    descriptionOfSpecialization = "At NovaCare Hospital, we take pride in our exceptional dermatology department, offering a comprehensive range of services for skin health. Our highly experienced and skilled dermatologists are dedicated to providing personalized care for various skin conditions, from routine checkups to advanced treatments. With a team of expert faculty members, we ensure that our patients receive top-quality care, backed by the latest research and technology in dermatology. Your skin health is in capable hands at NovaCare."
}else if(clickedSpecialization === "cardiology"){
    clickedSpecialization = "cardiology"
    descriptionOfSpecialization="At NovaCare Hospital, our Cardiology department is staffed with top-tier specialists dedicated to heart health. Our experienced cardiologists offer comprehensive diagnostic services, treatment plans, and ongoing care for conditions such as hypertension, heart disease, and arrhythmias. With state-of-the-art equipment and a patient-centered approach, we ensure that our patients receive the highest standard of cardiac care, helping them lead healthier lives."
}else if(clickedSpecialization === "nephrology"){
    clickedSpecialization = "nephrology"
    descriptionOfSpecialization="NovaCare Hospital's Nephrology department is equipped with a team of expert nephrologists who specialize in diagnosing and treating kidney-related conditions. From chronic kidney disease to dialysis and kidney transplants, our skilled doctors provide personalized care to manage and improve kidney health. We are committed to providing compassionate care and advanced treatments to ensure the best outcomes for our patients."
}else if(clickedSpecialization === "neurology"){
    clickedSpecialization = "neurology"
    descriptionOfSpecialization="At NovaCare Hospital, our Neurology department offers comprehensive care for a wide range of neurological conditions, including stroke, epilepsy, and neurodegenerative diseases. With a team of experienced neurologists and access to the latest diagnostic tools, we provide accurate assessments and tailored treatment plans to improve the quality of life for our patients. Our commitment is to deliver expert care for both acute and chronic neurological conditions."
}else if(clickedSpecialization === "plastic-surgery"){
    clickedSpecialization = "plasticsurgery"
    descriptionOfSpecialization="The Plastic Surgery department at NovaCare Hospital is known for its expertise in both reconstructive and cosmetic surgery. Our skilled surgeons are dedicated to enhancing the quality of life through various procedures, from restoring function after injury to offering aesthetic enhancements. We focus on delivering compassionate, patient-centered care with the latest techniques and technologies to help individuals achieve their desired outcomes."
}else if(clickedSpecialization === "urology"){
    clickedSpecialization = "urology"
    descriptionOfSpecialization="NovaCare Hospital's Urology department is home to a team of experienced urologists who specialize in treating conditions affecting the urinary tract and male reproductive system. Whether it's dealing with kidney stones, prostate issues, or urinary incontinence, our urologists provide comprehensive care and advanced treatment options. We are committed to ensuring the best possible outcomes with a personalized approach to every patient's needs."

}


const abouth1 = document.querySelector('.about > h1')
const aboutp = document.querySelector('.about > p')

abouth1.textContent = `About ${clickedSpecialization} at NovaCare`
aboutp.textContent = `${descriptionOfSpecialization}`

let arrayOfDocs = [];
const template = document.querySelector('#doctor-card-template')
const imageInCard = document.querySelector('.img-in-img-div')
const doctorCards = document.querySelector('.doctor-cards')
fetch('../jsonFiles/doctors-list.json')
.then((res)=>{
    if(!res.ok)
        throw Error("unable to fetch data from json")
    return res.json()
}).then((data)=>{
    for(const doctor of data.doctors){
        let lowerCaseSpecialization;
        lowerCaseSpecialization = doctor.specialization.toLowerCase()
        if(lowerCaseSpecialization==='plastic surgery')
            lowerCaseSpecialization = 'plasticsurgery'
        console.log(lowerCaseSpecialization)
        console.log('clicked specialization:' + clickedSpecialization)
        if(lowerCaseSpecialization === clickedSpecialization)
            arrayOfDocs.push(doctor)
    }
    

    for(const dat of arrayOfDocs){
            const doctorCard = template.content.cloneNode(true).children[0]
            const pEdu = doctorCard.querySelector('.pEdu')
            const pReg = doctorCard.querySelector('.pReg')
            const pExp = doctorCard.querySelector('.pExp')
            const pLoc = doctorCard.querySelector('.pLoc')
            const pSpe = doctorCard.querySelector('.pSpe')
            const pName = doctorCard.querySelector('.p-name')
            const image = doctorCard.querySelector('img')
            image.src = dat.imgSrc
            pName.textContent = dat.dName
            pEdu.textContent = dat.education
            pReg.textContent = dat.registrationNo
            pExp.textContent = dat.experience
            pLoc.textContent = dat.res
            pSpe.textContent = dat.specialization
            doctorCards.appendChild(doctorCard)
            doctorCard.addEventListener('click',function(event) {
                if(event.target.matches('.book-appointment-btn'))
                    localStorage.setItem('lastUpdated','doctorChosen')
                    localStorage.removeItem('doctorChosen');
                    localStorage.setItem('doctorChosen',JSON.stringify(dat))
                    window.location.href = '../bookAppointment/doctorPage.html'
            })
    
    }
})













