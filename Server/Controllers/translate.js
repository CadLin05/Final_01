//python service pretty much 

import { ChildProcess } from "child_process";
import { spawn } from "child_process";
import path from "path";

const TranslatePath = path.join('Routes', 'Python', 'Translate.py');

export const executePy = async(script, args) => {
    const argz = args.map(arg => arg.toString());
    const py = spawn('python', [script,...argz])
    const output = await new Promise((resolve, reject) =>{
        let output = "";
        py.stdout.on('data', (data) => {
            output += data.toString();
        })
        //errors
        py.stderr.on('data', (data) => {
            console.error(`[python] error happened : ${data}`);
            reject(`Error happened in ${script}`);
        });
        py.on('exit', (code) =>{
            console.log(`Child process exited with code ${code}`);
            resolve(output);
        });
    });
    return output;
}

