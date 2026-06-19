import { useState } from "react";
import {supabase} from "../supabase-client"
const Tasks = () =>{
    const [newTasks , setTasks] = useState({title: " ", description:" "});
    
    const AddTasks = (e) =>{
        const name = e.target.name;
        const val = e.target.value
        setTasks((prev)=> ({
         ...prev , 
         [name]:val
        }))

    }

    const handleSubmit= async(e:any)=>{
        e.preventDefault();
          const {error} = await supabase.from('tasks').insert(newTasks).single();
          console.log("error", error);
    }
    


    return(
<form style={{width:"300px", height:"300px" , border:"5px black solid",marginLeft:"30%", marginTop:"20%",borderRadius:"10px"}} onSubmit={handleSubmit}>
   
    <div style={{display:"flex", flexDirection:"column",alignItems:"center",marginTop:"15px",gap:"40px"}}>
   
   <input type="text" style={{width:"200px", height:"40px",textAlign:"center",fontWeight:"bolder", border:"3px green solid",borderRadius:"10px"}} placeholder="Enter the tasks" value={newTasks.title} name="title" onChange={AddTasks}/>
    
    <textarea  style={{width:"200px", height:"120px",textAlign:"center",fontWeight:"bolder", border:"3px red solid",borderRadius:"10px"}}placeholder="Write the description please" value={newTasks.description} name="description" onChange={AddTasks}/>
   
    <button style={{width:"150px", height:"20px", borderRadius:"10px", backgroundColor:"red",}} type="submit">Add</button>
    </div>
  
</form>
    );
}
export default Tasks;