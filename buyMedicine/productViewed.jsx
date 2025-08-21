import React from "react";
import { createRoot } from "react-dom/client";
import {ProductContainerComponent} from "./ReactComponents/productContainer.jsx";
import CategoryContainer from "./ReactComponents/categoryContainer.jsx";
const loadingGif = document.getElementById("loading-gif")
const mainContainer = document.getElementById("main-container")
window.onload = () => {
    loadingGif.classList.toggle("hidden")
    mainContainer.classList.toggle("hidden") 
}


const productDetails = document.querySelector("#baby-care-product-container");
const categoryContainer = document.getElementById("category-container")


if (productDetails) {
    const root = createRoot(productDetails);
    root.render(
        <div>
             <ProductContainerComponent/>
             <div className="overflow-x-auto">
             <CategoryContainer/>
             </div>
        </div>
   
);
} else {
    console.error("Element with id 'baby-care-product-container' not found.");
}


