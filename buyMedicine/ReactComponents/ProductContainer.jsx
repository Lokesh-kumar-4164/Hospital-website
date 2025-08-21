import React from "react"


let product;
const productFromSearch = JSON.parse(localStorage.getItem("product"))
const productFromFrontPage = JSON.parse(localStorage.getItem("productAtFrontPage"))
console.log(productFromSearch)
console.log(productFromFrontPage)

if(productFromSearch){
    product = productFromSearch
}else{
product = productFromFrontPage
}


export function ProductContainerComponent(){
    const today = new Date();
    const after5days = new Date()
    after5days.setDate(today.getDate()+5)
    const deliveryDate = after5days.toISOString().split('T')[0];

    return(
        <div className="flex p-4 space-x-16  ">

        <div id="image-carrier-div" className="w-[40%]">
            <img src={product.imgSrc} className="rounded-xl h-96 " alt=""/>
        </div>
        <div className="w-[80%] space-y-3">
            <h2 id="product-name" className="text-3xl">{product.name}</h2>
            <span>Category:</span>
            <span id="category-name">{product.category}</span><hr className="border-2 w-[100%]"/>
            <div id="price" className="flex" ><img src="../../assets/rupee-symbol.svg" className="w-4 opacity-70 block"/><p>999</p></div>
            <p>Inclusive of all taxes</p>
            <div id="description" >
                <h2 className="text-2em pb-2">About product</h2><hr/>
                <p className="text-[0.8rem]">{product.description}</p>
            </div>
            <div className="h-8"></div>
            
            <div className="flex">
                <div className="product-options">
                    <img src="../assets/free-delivery.svg"  className="h-10"/>
                    <p className="text-[0.8em]">Free Delivery</p>
                </div>
                
                <div className="product-options">
                    <img src="../assets/returnable.svg" className="h-10" alt=""/>
                    <p className="text-[0.8em]">returnable</p>
                </div>
                <div className="product-options">
                    <img src="../assets/secured-transaction.svg" className="h-10" alt=""/>
                    <p className="text-[0.8em]">Secured Transaction</p>
                </div>
                
                
            </div>
            <hr/>
            
            <div className="text-blue-500">
                <span>Free Delivery on </span><span id="delivery-date">{deliveryDate}</span>
            </div>
            <button className="add-to-cart-btn">ADD TO CART</button>
        </div>
        
    </div>
    )
}