
 



function Moviecard(props) {
   
    return ( 
        <>
        <div className="Moviecarddetail">
            <img src={props.img} alt="" />
            <p><b>Movie name:</b>{props.name}</p>
            <p><b>Hero:</b>{props.heroname}</p>
            <p><b>director:</b>{props.director}</p>
            <button className="download">download</button>
            <button onClick={()=>(props.delete(props.id))}>delete</button>
            
        </div>
        
          
        </>
     );
}

export default Moviecard ;