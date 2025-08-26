import { useState } from "react"

export default function Register(){
    const [name, setName] = useState([]);
    const [email, setEmail] = useState([]);
    const [password, setPassword] = useState([]);

    return(
        <div>
         This is register Form 
         <form action="register" method="POST">
            <input 
            type="text"
            placeholder="Enter Your name"
            name="name"
            />
         </form>
        </div>
    )
}