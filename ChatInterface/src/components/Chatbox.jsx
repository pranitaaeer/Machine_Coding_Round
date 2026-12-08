import { useState } from "react"
import "../styles/Chatbox.css"
import { BsSend } from "react-icons/bs";
const Chatbox = () => {
    const [messages,Setmesages]=useState([])
    const [message,Setmesage]=useState([])
    
    const addmsgA=()=>{
       if(!message.trim()) return
       Setmesages((prev)=>[...prev,{msg:message,sender:"A",time: new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
   })}])
       Setmesage("")
    }
    const addmsgB=()=>{
        if(!message.trim()) return
        Setmesages((prev)=>[...prev,{msg:message,sender:"B",time:new Date().toLocaleTimeString("en-US",{
           hour:"numeric",
           minute:"2-digit",
           hour12:true 
        })}])
        Setmesage("")
    }
  return (
    <div className='container'>
        
        {/* Chatbox */}

       <div className="c-container">

    {messages.length === 0 ? (
        <>
            <div className="chatbox">
                <p className="msg">Hey! How are you?</p>
                <p className="time">10:30 AM</p>
            </div>

            <div className="chatbox2">
                <p className="msg">I'm good! What about you?</p>
                <p className="time">10:31 AM</p>
            </div>
        </>
    ) : (
        messages.map((item, index) => (
            <div
                className={item.sender === "A" ? "chatbox" : "chatbox2"}
                key={index}
            >
                <p className="msg">{item.msg}</p>
                <p className="time">{item.time}</p>
            </div>
        ))
    )}

</div>
      
      {/* input */}

      <div className="bottom">
        <input 
           type="text"
           placeholder="Type a message"
           value={message}
           onChange={(e)=>Setmesage(e.target.value)}
           className="input"
        />

        <button><BsSend  size={28} color="white" style={{ transform: "rotate(180deg)" }} onClick={addmsgA}/></button>
        <button><BsSend  size={28} color="white" onClick={addmsgB} /></button>

      </div>

    </div>
  )
}

export default Chatbox