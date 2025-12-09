import {server} from "./config.js";

export const sendRequest = async(route = "/", method = "GET", data = null) => {
    const url = server.url + route;

   

    const jwt = localStorage.getItem("token");//we create this key\
    
    const headers = {"Content-Type": "application/json"};
    if (jwt){
            headers.authorization = 'Bearer ' + jwt;//bearer token always starts with bearer, or it wont work properly
    }

    const options = {
        method: method,
        headers,
        body: data
    };
    console.log(options);
    const response = await fetch(url,options);
    
    return response;
};


//register specific, only change is route
export const sendRegRequest = async(route = "/users/register", method = "GET", data = null) => {
    const url = server.url + route;
    const jwt = localStorage.getItem("token");//we create this key\
    //returns string or null
    const headers = {"Content-Type": "application/json"};
    if (jwt){
            headers.authorization = 'Bearer ' + jwt;//bearer token always starts with bearer, or it wont work properly
    }

    const options = {
        method: method,
        headers,
        body: data
    };
    
    const response = await fetch(url,options);
    
    return response;
};



//returns string or null

    /*const headers = {"Content-Type": "application/json"};
    if (jwt){
        options.headers = {
            authorization: 'Bearer ' + jwt,//bearer token always starts with bearer, or it wont work properly
        };
    };*/

 /*const options = {
        method: method,
        body: data
    };*/