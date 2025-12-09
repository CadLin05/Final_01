import { sendRequest } from "./fetch.js";

//for logging in
document.querySelector("form").addEventListener("submit", async (ev) =>{
    ev.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const body = JSON.stringify({
        username: username,
        password: password
    });
await attemptLogin(body);
});

const attemptLogin = async (data) => {
    try {
        const response = await sendRequest("/users/login", "POST", data);
        if (response.ok){
            const response_data = await response.json();
            localStorage.setItem("token", response_data.token);//store token in local storage 
            localStorage.setItem("user", JSON.stringify(response_data.user));//store user info in local storage
            window.location.href = "../html/index.html"                                                                                                                       //main page rediredtion
        }else{
            alert("Login failed. Check your username and password.");
            throw new Error(`Authentication issue:  ${response.status}`);
        }
    } catch (e) {
        console.log("Authentication failed: ", e);
    }
}