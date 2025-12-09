import { sendRegRequest } from "./fetch.js";

document.querySelector("form").addEventListener("submit", async (ev) =>{
    ev.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const body = JSON.stringify({
        username: username,
        password: password
    });
await attemptRegister(body);
});

const attemptRegister = async (data) => {

    try {
        const response = await sendRegRequest("/users/register", "POST", data);
        const contentType = response.headers.get("content-type");
        let response_data;

        if (contentType && contentType.includes("application/json")){
            response_data = await response.json();
        }else{
            response_data = {success: false, message: await response.text()};
        }

        if (response.ok && response_data.success){
            localStorage.setItem("jwt", JSON.stringify(response_data.token));//store token in local storage 
            localStorage.setItem("user", JSON.stringify(response_data.user));//store user info in local storage
            window.location.href = "../html/login.html"
                                                                                                                              //main page rediredtion
        }else{

            alert(`Registration failed. Check your username and password. Response message: ${response_data.message}`);
            //throw new Error(`Authentication issue:  ${response.status}`);
        }
    } catch (e) {
        console.log("Authentication failed: ", e);
        alert("An unexpected error occurred. Please try again later.");
    }
}

/*

const attemptRegister = async (data) => {
    try {
        const response = await sendRegRequest("/register", "POST", data);
        const contentType = response.headers.get("content-type");
        let response_data;
        if (contentType && contentType.includes("application/json")){
            response_data = await response.json();
        }else{
            response_data = {success: false, message: await response.text()};
        }
        if (response.ok && response_data.success){
            const text = await response.text();
            console.log("Server response:", text);
            const response_data = await response.json();
            localStorage.setItem("jwt", JSON.stringify(response_data.token));//store token in local storage 
            localStorage.setItem("user", JSON.stringify(response_data.user));//store user info in local storage
            window.location.href = "./index.html"                                                                                                                       //main page rediredtion
        }else{
            alert("Login failed. Check your username and password.");
            throw new Error('Authentication issue: ', response.status);
        }
    } catch (e) {
        console.log("Authentication failed: ", e);
    }
}*/