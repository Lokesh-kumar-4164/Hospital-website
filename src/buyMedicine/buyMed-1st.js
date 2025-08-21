const mainContainer = document.querySelector('#main-container');
const loadingGif = document.querySelector("[loading-gif-container]")
window.onload = () => {
    loadingGif.classList.toggle("flex");
    loadingGif.classList.toggle("hidden");
    
    mainContainer.classList.toggle("hidden");
    mainContainer.classList.toggle("block");
    
}


const loginBtn = document.querySelector('#login-btn')
const loginDiv = document.querySelector('#login-div')
// const allDivExceptLoginDiv = document.querySelectorAll('div:not(#login-div)')
// allDivExceptLoginDiv.forEach((e)=>{
//     e.classList.toggle("blur-xl")
// })
loginDiv.addEventListener('click',(event)=>{
    event.stopPropagation();
})
const loginCoverDiv = document.getElementById("login-cover-div");
loginCoverDiv.addEventListener('click',(event)=>{
    
    loginCoverDiv.classList.toggle('hidden')
})
const cancelBtn = document.querySelector('[cancel-btn]');
const loginForm = document.querySelector('[login-form]')
cancelBtn.addEventListener('click',()=>{
    loginCoverDiv.classList.toggle('hidden')
    subMainContainer.classList.toggle('blur-xl')
    loginForm.reset()
})



let loginActive = false
const subMainContainer = document.querySelector('#sub-main-container')
loginBtn.addEventListener('click', function(){
    loginCoverDiv.classList.toggle('hidden')
    subMainContainer.classList.toggle('blur-xl')
    loginActive = true
})



// Handling signup button 

const signUpBtn = document.querySelector('[sign-up-btn]');
signUpBtn.addEventListener('click',(event) => {
    event.preventDefault()
    window.location.href = './signUp.html'
})



const template = document.querySelector("#baby-care-product-template");
const searchMedsInput = document.querySelector(".search-meds")
const babyCarecontainer = document.querySelector("[baby-care-product-container]");
const personalCarecontainer = document.querySelector("[personal-product-container]");
let personalCareProducts = [];


//fetching from js file
let jsonData;
const jsonURL = '../jsonFiles/products.json';
(async () => {
    try{
        const response = await fetch(jsonURL);
            if(!response.ok)
                throw new Error("Error while fetching");
            jsonData = await response.json();
            
    }catch(e){
        console.log("error occured while fteching");
    }  
    let products = [];
    let babyCareProducts = [];
    for(const product of jsonData.products){
        products.push(product)
        if(product.category==='Baby Care')
            babyCareProducts.push(product);
        else if(product.category ==='Personal Care')
            personalCareProducts.push(product)
    }
    

    let babyCareProductsArray =  babyCareProducts.map((e) => {
        const product = template.content.cloneNode(true).children[0];
    const productImage = product.querySelector("[product-image]");
    const productName = product.querySelector('[product-name]')
    const productPrice = product.querySelector("[product-price]");
    const addToCart = product.querySelector("[add-to-cart-btn]");
    productName.textContent = e.name;
    productImage.src = e.imgSrc;
    
    productPrice.textContent = e.price;
    addToCart.addEventListener('click',() => {
        console.log("Button pressed")
    })
    babyCarecontainer.appendChild(product)
    return {obj:e,element: product}

    })

    let personalCareProductsArray =  personalCareProducts.map((e) => {
        const product = template.content.cloneNode(true).children[0];
    const productImage = product.querySelector("[product-image]");
    const productName = product.querySelector('[product-name]')
    const productPrice = product.querySelector("[product-price]");
    const addToCart = product.querySelector("[add-to-cart-btn]");
    productName.textContent = e.name;
    productImage.src = e.imgSrc;
    productPrice.textContent = e.price;
    
    addToCart.addEventListener('click',() => {
        console.log("Button pressed")
    })

    personalCarecontainer.appendChild(product);
    return {obj:e, element:product}

    })

    
    let mapp = [] ;
    const searchContainer = document.querySelector("#search-container")
    const searchtemplate = document.querySelector("[template-of-search-meds]")

    mapp = products.map((e) => {
        const product = searchtemplate.content.cloneNode(true).children[0];
        
        const medicineName = product.querySelector("[medicine-name]");
        const medicineCategory = product.querySelector("[medicine-category]");
        
        medicineName.textContent = e.name;
        medicineCategory.textContent = e.category;
        searchContainer.appendChild(product)
        
        return {name:e.name, obj:e, element:product}

    })
    

    searchMedsInput.addEventListener('input',(event) => {
        const valueInSearch = event.target.value.toLowerCase();
        
        mapp.forEach((e) => {
            const isVisible = (e.name).toLowerCase().includes(valueInSearch);
            e.element.classList.toggle("hidden",!isVisible);
        })
        
    })
    
    mapp.forEach((e) => {
        e.element.addEventListener('click',() => {
            localStorage.setItem("productAtFrontPage",JSON.stringify({}));
            localStorage.setItem("product",JSON.stringify(e.obj));
            window.location.href = './productViewed.html';
        })
    })

    babyCareProductsArray.forEach((e) => {
        e.element.addEventListener("click", () => {
            localStorage.setItem("product",JSON.stringify({}));
            localStorage.setItem("productAtFrontPage",JSON.stringify(e.obj));
            window.location.href = "./productViewed.html"
        })
    })

    
    
})();

// products div template handling 




