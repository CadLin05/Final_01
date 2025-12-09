
const authBtn = document.getElementById("auth_btn");
const historyBtn = document.getElementById("history_btn")
const inputBox = document.getElementById("txt_input");
const outputBox = document.getElementById("txt_output");
const txt_translate_btn = document.getElementById("txt_translate_btn");
const langSelect = document.getElementById("out_drpdwn");
const modal = document.getElementById("modal");
const modal_text = document.getElementById("modal_text");
const span = document.getElementsByClassName("close")[0];

outputBox.innerText = "Translated text will appear here.";



//check if a user is logged in

const loggedIn = async()=>{
    const token = localStorage.getItem("token");
    console.log(token);
    if(!token) return false;
    const response = await fetch("http://127.0.0.1:3000/",{
        headers: { "Authorization" : "Bearer " + token}
    });
    console.log(response)
   
    return response.ok;
    //fetches the json from the login route, if it returns success: true then you are logged in
}


//updating nav login/logout button

const updateAuthBtn = async()=>{

    if(await loggedIn()){
        console.log("logged in")
        authBtn.textContent = "Logout";
        historyBtn.classList.remove('hidden');
        
        authBtn.onclick = async() =>{
            //remove token for logout
            localStorage.removeItem("token");
            
            //updating button back to login
            authBtn.textContent = "Login";
            historyBtn.classList.add('hidden');
            authBtn.onclick = () => window.location.href = "../html/login.html";
            
        };

    } else{
        //default?
        authBtn.textContent = "Login";
        historyBtn.classList.add('hidden');
        authBtn.onclick = () => window.location.href = "../html/login.html";

    }
}

updateAuthBtn();

//fetch text to server
const txt_to_server = async(ev) => {
    ev.preventDefault();

    outputBox.innerText = "Translating...";
    console.log("Button clicked!");

    const text = inputBox.value;
    const targetLang = langSelect.value;

    console.log("Sending:", text);
    const response = await fetch("http://127.0.0.1:3000/translate", {//http://localhost:3000/translate
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ text, targetLang }),
        
    });

    const output = await response.json();
    //outputBox.value = output.translation;
    outputText = output.translation
    outputBox.innerText = outputText;
    console.log("Received:", output);


    //saving the translation to history
    const token = localStorage.getItem("token");
    console.log("save section token: ", token);
    if(!token) return false;
    if(token && await loggedIn()){
        console.log("saving to history...");
        const saveResponse = await fetch("http://127.0.0.1:3000/history/save", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({ text: outputText }),
        });
        console.log("translation saved to history");
        console.log(saveResponse);
        console.log("save response: ", saveResponse.status)
        if (saveResponse.ok){
            console.log("Save was successful")
        }else{
            console.error("Save failed")
        }
    
        


    }else{
        console.log("Not logged in or token missing");
    }
};


//history btn modal pop up

historyBtn.onclick = function(){
    modal.style.display = "block"
}
span.onclick = function() {
    modal.style.display = "none"
}
window.onclick = function(event){
    if(event.target == modal){
        modal.style.display = "none";
    }
}

const history_display = async(ev) =>{
    ev.preventDefault();
    const token = localStorage.getItem("token")
    if (!token) return alert("Not logged in");
    const getResponse = await fetch("http://localhost:3000/history/last", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    });
    const data = await getResponse.json()
    modal_text.innerHTML = data.lastTranslation || "No history."

}

historyBtn.addEventListener('click', history_display);
txt_translate_btn.addEventListener('click', txt_to_server);












//previous translations using get, need sql setup
//apply later once database fully setup
/*async function getHistory() {
    const res = await fetch("http://localhost:3000/history"); // GET by default
    const data = await res.json();
    console.log(data);
}*/

/* TRY-CATCH VERSION
try {
            const saveResponse = await fetch("http://127.0.0.1:3000/history/save", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({ text: outputText }),
            
        });
        console.log("translation saved to history");
        console.log(saveResponse);
            console.log("save response: ", saveResponse.status)
            if (saveResponse.ok){
                console.log("Save was successful")
            }else{
                console.error("Save failed")
            }
        } catch (error) {
            console.error("Fetch error: ", error)
        }*/

 /*
    const data = await response.json();*/
    //console.log(data)
    //return data.success;