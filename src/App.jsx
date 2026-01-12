
import { useState } from 'react'
import Usercard from './Components/Usercard'
import Counter from './Counter'
import Button from './Components/Button'

const App = () => {
   const name="Khaviuhan"
   const age=5
   const city="Chennai"
   const admin=true
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };
    const [message, setMessage] = useState("Hello");

  const handleSave = () => {
    setMessage("✅ Data Saved");
  };

  const handleCancel = () => {
    setMessage(""); 
  };


  
  return (
    <>
    < h1 className='bg-black text-white p-5 flex items-center justify-center'>Basic Props Flow</h1>
    <Usercard username={name} userage={age} usercity={city} admin={admin} />
        < h1 className='bg-black text-white p-5 flex items-center justify-center'>Counter</h1>

        <div>
      <Counter count={count} increment={increment} decrement={decrement} />
    </div>
            < h1 className='bg-black text-white p-5 flex items-center justify-center'>Dafault Props</h1>

           <div className="p-6 space-y-4">
      {message && (<p className="text-lg font-semibold text-green-600"> {message}</p>)}

      <Button label="Save" onClick={handleSave} />
      <Button label="Cancel"variant="secondary"onClick={handleCancel} />
    </div>

    </>
  )
}

export default App