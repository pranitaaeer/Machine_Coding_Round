import "./App.css"

const App = () => {
  return (
    <div className="box">
      <div className="main">
         <div className="upper">
          <div  className="ans">300,000</div>
         </div>
         <div className="container">
          <div className="lower">
          <div className="top">
            {["C","X","%","÷"].map((symbol)=>(
                <button>{symbol}</button>
            ))}
          </div>
          <div className="middle">
             <div className="numbers">
               {[1,2,3,4,5,6,7,8,9].map((n)=>(
            <button>{n}</button>
           ))}
             </div>
           <div className="right">
            {["-","*","+"].map((symbol)=>(
                <button>{symbol}</button>
            ))}
          </div>
          </div>
          
          <div className="bottom">
            {[0,".","="].map((symbol)=>(
                <button>{symbol}</button>
            ))}
          </div>
         </div>
         </div>

    </div>
    </div>
  )
}

export default App