
import "../styles/Header.css"
import { BsThreeDotsVertical } from "react-icons/bs";
const Header = () => {
  return (
    <div className="header">
       <div className="left">
         <div className="logo">L</div>
         <div className="user-info">
          <h1>Chat Room</h1>
          <p>Online</p>
        </div>
       </div>

       <div className="right"><BsThreeDotsVertical  size={18}/></div>
    </div>
  )
}

export default Header