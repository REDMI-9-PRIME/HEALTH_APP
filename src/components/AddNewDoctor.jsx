import { useState } from 'react'
import './Styles.css'
import Home from './Home'

function AddNewDoctor() {

    const [name, setName] = useState('')
    const [specialization, setSpecialization] = useState('')
    const [age, setAge] = useState('')
    const [salary, setSalary] = useState('')
    const [gender, setGender] = useState('')

    const [newdoctor,setNewdoctor]=useState(null)

    function handleform(e) {
        e.preventDefault();


        const doctor = {
            name,
            specialization,
            age,
            salary,
            gender
        }
        setNewdoctor(doctor)
        console.log(doctor)
        alert("Doctor Added Successfully")

        // Clear form after submit
        setName('')
        setSpecialization('')
        setAge('')
        setSalary('')
        setGender('')
    }

    // Button onclick function
    function handleClick() {
        console.log("ADD Button Clicked")
    }

    return (
        <div className='formcontainer'>

            <h2 className='heading'>Add New Doctor</h2>

            <form onSubmit={handleform}>

                <input
                    type="text"
                    className='textfield'
                    value={name}
                    placeholder='Enter Doctor Name'
                    onChange={e => setName(e.target.value)}
                />

                <input
                    type="text"
                    className='textfield'
                    value={specialization}
                    placeholder='Enter Specialization'
                    onChange={e => setSpecialization(e.target.value)}
                />

                <input
                    type="number"
                    className='textfield'
                    value={age}
                    placeholder='Enter Age'
                    onChange={e => setAge(e.target.value)}
                />

                <input
                    type="number"
                    className='textfield'
                    value={salary}
                    placeholder='Enter Salary'
                    onChange={e => setSalary(e.target.value)}
                />

                <select
                    className='textfield'
                    value={gender}
                    onChange={e => setGender(e.target.value)}
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                <button
                    type='submit'
                    onClick={handleClick}
                >
                    ADD
                </button>

            </form>
            <Home newdoctor={newdoctor} />
        </div>
    )
}

export default AddNewDoctor