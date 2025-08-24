import React, { useCallback, useEffect, useState,useRef } from 'react'

const App = () => {
  

const [length,setLength] = useState(8);  
const [useNumbers,setuseNumbers] = useState(false);
const [specialChars,setSpecialChars] = useState(false);
const [finalPassword,setFinalPassword] = useState("");

// useRef hook
const passwordRef = useRef(null);

const PasswordGenerator = useCallback(()=>{ 
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let password = ""
  if(useNumbers){
    str+='0123456789'
  }
  if(specialChars){
    str+='$#@&{)}(!~%_';
  }

  for(let i=1;i<=length;i++){
    let index = Math.floor(Math.random()*str.length+1);
     password += str.charAt(index);
    }

    setFinalPassword(password);

},[useNumbers,specialChars,setFinalPassword,length])

useEffect(()=>{
  PasswordGenerator();
},[length,useNumbers,specialChars,PasswordGenerator])

const copyPasswordToClickBoard = useCallback(()=>{
  window.navigator.clipboard.writeText(finalPassword);
  passwordRef.current?.select();
},[finalPassword])


  return (
    <div className='w-full h-screen bg-slate-800 text-white  flex justify-center items-center'>
      <div className='w-2xl h-60 bg-gray-600  rounded-xl flex justify-center items-center flex-col gap-6' >
        <h1 className='text-3xl'>Password Generator</h1>
        <div id='inputdata' className='flex gap-4 '>
          <input className='bg-white text-xl px-3 py-4 w-92 text-black' type="text" value={finalPassword} 
          ref={passwordRef}
          />
          <button onClick={copyPasswordToClickBoard} className='bg-sky-700 px-6 cursor-pointer rounded' >Copy</button>
        </div>

        <div id='features' className='flex  w-full px-4 gap-5 translate-x-20 '>
          <input type="range" min={6} max={100} className='cursor-pointer' value={length} onChange={(e)=>{
            setLength(e.target.value);
          }} />
          <label> Length:{length}</label>
          <input type="checkbox" defaultChecked={useNumbers} onChange={()=>{
            setuseNumbers((prev)=>{
                prev = !prev;
                return prev;
            })
          }} />
          <label >Numbers</label>
          <input type="checkbox" defaultChecked={specialChars} onChange={()=>{
            setSpecialChars((prev)=>{
                prev = !prev;
                return prev;
            })
          }} />
          <label >Characters</label>
        </div>
        
      </div>
      
    </div>
  )
}

export default App