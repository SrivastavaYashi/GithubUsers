import {useEffect, useState } from "react"

function Body()
{
    const[Profile,setProfile]=useState([]);
    const[number,setNumber] =useState("");
    const[search,setSearch] =useState(10);
   

    //     const generateProfiles = useCallback( async ()=>{
    //     const random = Math.floor(Math.random()*6000)+1;
    //     try{
    //     const res = await fetch(`https://api.github.com/users?since=${random}&per_page=${search}`);
    //     const data = await res.json();
    //     setProfile(data);
    //     }
    //     catch(error)
    //     {
    //         console.error('Error fetching users:', error);
    //     }
    //    },[search])

       async function generateProfiles()
       
        {
            const random = Math.floor(Math.random()*6000)+1;
            try{
            const res = await fetch(`https://api.github.com/users?since=${random}&per_page=${search}`);
            const data = await res.json();
            setProfile(data);
            }
            catch(error)
            {
                console.error('Error fetching users:', error);
            }
       }
       

    useEffect(()=>{generateProfiles();},[search])

return(
    <>
    <div className="SearchBar">
    <input type="text" value={number} onChange={(e)=>{setNumber(e.target.value)}}></input>
    <button onClick={()=>{setSearch(Number(number))}}>Search</button>
    </div>
    <div className="profiles">
     {Profile.map((value)=>{
       return(<div key={value.id} class="cards">
            <img src={value.avatar_url}></img>
            <h2>{value.login}</h2>
            <a href={value.html_url} target="blank">Profile</a>
        </div>)
     })}
    </div>
    </>
)
}

export default Body;