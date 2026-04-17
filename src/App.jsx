import { useState, useCallback, useEffect,useRef } from 'react'
import './index.css'

function App() {
  const [length, setlength] = useState(8)
  const [numberallow, numbernotallow] = useState(false)
  const [charallow, charnotallow] = useState(false)
  const [Password, setPassword] = useState("")

//useref hook
const passwordref=useRef(null)

  const Passwordgenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMOPQRSTUVWXYZabcdefghijklmopqrstuvwxyz"

    if (numberallow) str += "1234567890"
    if (charallow) str += "!@#$%^&*_+/?';"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPassword(pass)

  }, [length, numberallow, charallow, setPassword]) // setpassword ka logic hai yahan se password generate hoga keeping number charter and length in

const copypastetoclipboard=useCallback(()=>{
  passwordref.current?.select();
  window.navigator.clipboard.writeText(Password)
},[Password])

  useEffect(()=>{
    Passwordgenerator()
  },[length,numberallow,charallow,Passwordgenerator])
  return (

    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700'>
      <h1 className='text-4xl text-center text-white'>Password Generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={Password}
          className="outline-none w-full py-1 px-3"
          placeholder="Password"
          readOnly
          ref={passwordref}
        />
        <button onClick={copypastetoclipboard}
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => { setlength(e.target.value) }}
          />
          <label>Length: {length}</label>
        </div>
        <div className="flex items-center gap-x-1">
      <input
          type="checkbox"
          defaultChecked={numberallow}
          id="numberInput"
          onChange={() => {
              numbernotallow((prev) => !prev);
          }}
      />
      <label htmlFor="numberInput">Numbers</label>
      </div>
      <div className="flex items-center gap-x-1">
          <input
              type="checkbox"
              defaultChecked={charallow}
              id="characterInput"
              onChange={() => {
                  charnotallow((prev) => !prev )
              }}
          />
          <label htmlFor="characterInput">Characters</label>
      </div>
      </div>
    </div>


  )
}

export default App
