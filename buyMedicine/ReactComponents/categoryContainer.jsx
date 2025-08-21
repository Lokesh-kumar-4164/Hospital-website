import React, { useState, useEffect } from "react";

export default function CategoryContainer() {
  const productObject = JSON.parse(localStorage.getItem("product"))
  const productObjectCategory = productObject.category
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    const url = "../../../jsonFiles/products.json";
    
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Response is not OK");
        }
        return response.json();
      })
      .then((data) => {
        let categoryProducts = [];
        data.products.forEach((e) =>
        {
          if(e.category === productObjectCategory)
            categoryProducts.push(e);
        
        });
        setProducts(categoryProducts); // ✅ Update state
      })
      .catch((error) => {
        console.error(error);
      });
  }, []); // ✅ Runs only once when component mounts

  return (
    <div className="product-container  w-screen ">
        <div className="flex overflow-auto whitespace-nowrap space-x-5 ">
      {products.map((e) => (
        <div key={e.id} className="product-div border border-1 border-teal-400 space-y-2 p-4 rounded-xl relative max-w-56 min-h-96 min-w-56">
          <img id="product-image" src={e.imgSrc} className="h-40 w-40 rounded-sm shadow-sm" alt={e.category} />
          <h2 id="product-name" className="font-semibold text-[1em]">{e.name}</h2>
          <div className="absolute top-[70%] flex flex-col pl-4 left-1">
            <div className="flex items-center h-8">
              <img src="../assets/rupee-symbol.svg" className="h-5 w-3 opacity-70" alt="rupee symbol" />
              <p id="product-price" className="p-3">{e.price}</p>
            </div>
            <button id="add-to-cart-btn" className="add-to-cart-btn font-semibold w-[100%]">ADD TO CART</button>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}
