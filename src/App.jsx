import { useState } from 'react'

import './App.css'

function App() {
  const [text, setText] = useState("")
  const[history,setHistory]=useState([])
  
  const changingText=(e)=>{
    setText(e.target.value)
    setHistory(prevHistory=>[...prevHistory,e.target.value])
}
const clearList=()=>{
  
  setText("")
    setHistory([])
  
}
const count=text.length;
  
return (
<>
<input type="text" value={text} onChange={changingText}/><button onClick={clearList}>Clear</button>

<p>wordcount:{count}</p>
<p>TextList:{text}</p>

<p>History:{history.map((items,index)=><li key={index}>{items}</li>)}</p> 

</>
)
}

export default App
