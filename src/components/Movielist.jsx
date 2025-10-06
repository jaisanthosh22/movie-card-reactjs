
import Moviecard from "./Moviecard";
import Navbar from "./navbar";
import { data, redirect } from "react-router-dom";
import useFetch from "./useFetch";


function Movielist() {
    
    const [Movies, Error,setMovies]=useFetch("http://localhost:3000/Movies"); //
    
     
    function handledelete(id){
          
        const newMovielist=Movies.filter((Movie)=>Movie.id!=id);
        setMovies(newMovielist);

    }
   
  
    

    if(!Movies){
        return <>
        {!Error && <p style={{ color: "blue", fontWeight: "bold", fontSize: "16px" }}>Loading.....</p>}
        {Error && <p style={{ color: "red", fontStyle: "italic", fontSize: "14px" }}>{Error}</p>}

        </>;
       
    }
    
    const Movielist=Movies.map((Movies)=>(<Moviecard key={Movies.id} id={Movies.id} name={Movies.name} heroname={Movies.heroname} director={Movies.director} delete={handledelete}  img={Movies.img} />))
    
     
    return ( 
        <>
        {Movielist}
      
        </>
        
     );
}

export default Movielist;

