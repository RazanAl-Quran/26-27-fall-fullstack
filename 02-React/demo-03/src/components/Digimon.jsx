import { useEffect } from "react";
import axios from "axios";

const Digimon = () => {

    useEffect(()=>{
        // mounting
        axios.get("https://digimon-api.vercel.app/api/digimon")
        .then((result)=>{
            console.log(result.data);
            
        })
    },[])


    return (
        <div>
            
        </div>
    );
}

export default Digimon;
