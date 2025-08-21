const bookAppointment = document.querySelectorAll('.book-appointment-btn')
bookAppointment.forEach((e) => {
    e.addEventListener('click',function(){
        window.location.href = '../bookAppointment/bookappointment.html'
    })
})