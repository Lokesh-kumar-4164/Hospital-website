import React from "react";
import {createRoot} from "react-dom/client" 
import {FormComponent} from "./ReactComponents/formInSignUp"; 


createRoot(document.getElementById("form-div")).render(
    <FormComponent/>
)


