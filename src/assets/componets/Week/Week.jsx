import React, { useState } from 'react'
import "./Week.css"
const Week = () => {


    const [date,setDate]=useState("");
    const [result,setResult]=useState("");


    const findDay=()=>{
        if(!date){
            setResult("Plese select a valid date");
            return;
        }
         
        const selectDate=new Date(date);
        const days=[
            "Sunday",
            "monday","Tuesday","Wednesday","Thusday","Friday","Saturday",
        ];
        const dayName=days[selectDate.getDay()];
        setResult(`That date falls on ${dayName}`);

    };

  return (
    <div className='container'>
        <h1>Get Weekday</h1>

        <input type="date"
               value={date}
               onChange={(e)=>setDate(e.target.value)}
        />
        <button onClick={findDay}>Find Day</button>
        <p>{result}</p>
    </div>
  )
}

export default Week