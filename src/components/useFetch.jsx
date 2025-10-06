import { useEffect, useState } from "react";

const useFetch = (url)=>{
         
       const [Movies,setMovies]=useState(null);
        const[Error,setError]=useState(null);
        
    
      

      useEffect(()=>{
        setTimeout(()=>{
         fetch(url)
        .then(response=>{ 
            console.log(response);
            return response.json();
        }).then(data=>setMovies(data) )
        .catch((error)=>{
            console.log(error.message);
            setError(error.message);
        })

        },2000)
        
    },[url]);

    return [Movies,Error,setMovies];

}

     export default useFetch;


