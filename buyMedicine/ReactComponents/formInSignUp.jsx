import React from "react"
// import { handleForm } from "../buyMedicineServer"

export function handleForm(formData){
    const registerDetails = Object.fromEntries(formData);
    console.log(registerDetails)
}

export  function FormComponent(){
    return (
        <form action={handleForm} className="space-y-3  ">
                <div className="form-element-signup flex flex-col items-start">
                    <label htmlFor="s-user-first-name" className="text-[1rem]">First Name</label>
                    <input type="text" id="s-user-first-name"  name="first-name" autoComplete="off"   className=""/>
                </div>

                <div className="form-element-signup flex flex-col items-start">
                    <label htmlFor="s-user-last-name" className="text-[1rem]">Last name</label>
                    <input type="text" id="s-user-last-name"  name= "last-name" autoComplete="off"   className=""/>
                </div>

                <div className="form-element-signup flex flex-col items-start">
                    <label htmlFor="s-user-phone" className="text-[1rem]">Phone </label>
                    <input type="number" maxLength="10" id="s-user-phone" name="phone" autoComplete="off"   className=""/>
                </div>

                <div className="form-element-signup flex flex-col items-start">
                    <label htmlFor="s-user-email" className="text-[1rem]">Email</label>
                    <input type="email" id="s-user-email" name="email" autoComplete="off"  className=""/>
                </div>

                <div className="form-element-signup flex flex-col items-start">
                    <label htmlFor="s-user-password" className="text-[1rem]">Password</label>
                    <input type="password" id="s-user-password" name="password"  className=""/>
                </div>
                
                <div className="form-element-signup flex flex-col items-start">
                   <button  className="book-appointment-btn" >Register</button>
                </div>
            </form>

    )
}



