function Doctorcard({name,specilization,gender}){
    return(
        <div className='doctorcard'>
            <div>
                <img 
                  src="https://static.vecteezy.com/system/resources/previews/028/753/278/non_2x/doctor-icon-isolate-on-transparent-background-file-png.png" 
                  alt="" 
                />
            </div>

            <h1>{name}</h1>

            <div>{specilization}</div>

            <p>{gender}</p>

            <button>View More</button>
        </div>
    )
}

export default Doctorcard