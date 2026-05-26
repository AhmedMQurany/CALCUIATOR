import { useState } from 'react'
import './App.css'  

function App() {
  const [Value, setValue] = useState("")
  
  return (
    <>
    <section className="Home"> 
    <div className="container">
    <from>
     <div className="DISPLAY">
      <input type="text" value={Value} />
     </div>
     <div className="buttons">
      <div >
        <input type="button" value="AC" onClick={() => setValue("")} />
        <input type="button" value="DE" onClick={() => setValue(Value.slice(0, -1))} />
        <input type="button" value="." onClick={() => setValue(Value + ".")} />
        <input type="button" value="/" onClick={() => setValue(Value + "/")} />
      </div>
      <div>
        <input type="button" value="7" onClick={() => setValue(Value + "7")} />
        <input type="button" value="8" onClick={() => setValue(Value + "8")} />
        <input type="button" value="9" onClick={() => setValue(Value + "9")} />
        <input type="button" value="*" onClick={() => setValue(Value + "*")} />
      </div>
      <div>
        <input type="button" value="4" onClick={() => setValue(Value + "4")} />
        <input type="button" value="5" onClick={() => setValue(Value + "5")} />
        <input type="button" value="6" onClick={() => setValue(Value + "6")} />
        <input type="button" value="-" onClick={() => setValue(Value + "-")} />
      </div>
      <div>
        <input type="button" value="1" onClick={() => setValue(Value + "1")} />
        <input type="button" value="2" onClick={() => setValue(Value + "2")} />
        <input type="button" value="3" onClick={() => setValue(Value + "3")} />
        <input type="button" value="+" onClick={() => setValue(Value + "+")} />
      </div>
      <div>
        <input type="button" value="00" onClick={() => setValue(Value + "00")} />
        <input type="button" value="0" onClick={() => setValue(Value + "0")} />
        <input type="button" value="%" onClick={() => setValue(Value + "%")} />
        <input type="button" value="=" onClick={() => setValue(eval(Value))} />
      </div>
      </div>
    </from>
    </div>
    </section>
        


    </>
  ) }

export default App
