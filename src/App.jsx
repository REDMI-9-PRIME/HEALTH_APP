import React from 'react'
import Navbar from "./components/Navbar"
import Section from "./components/Section"
import Doctorcard from "./components/Doctorcard"
import AddNewDoctor from "./components/AddNewDoctor"
//import { useState } from 'react'
//import { useEffect } from 'react'

function App() {

 // let [count,setCount]=useState(0)
 // function addcount(){
 //   setCount(count+1)
 //   console.log(count)
 // }
 // useEffect(()=>{
 //  console.log('useeffect is running')
 // },[count])
  return (
    <div>
  
      <Navbar/>
      <Section/>

      <h1 className="doctor-heading">Our Doctors</h1>
      
      <div className="doctorcontainer">
      <Doctorcard name='vamsi' specilization='dentist' gender='male' />
      <Doctorcard name='dev' specilization='psychology' gender='male'/>
      <Doctorcard name='surya' specilization='muscles' gender='male'/>
      <Doctorcard name='teja' specilization='ENT' gender='male'/>
      <Doctorcard name='vasavi' specilization='cardio' gender='female'/>
      <Doctorcard name='varsha' specilization='neuro surgeon' gender='female'/>
      </div>
      <AddNewDoctor/>
    </div>
  )
}

export default App
