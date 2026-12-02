import React from 'react'
import Student from './components/Student.jsx'
import Addition from './components/Addition.jsx'
import StudentStatus from "./components/StudentStatus";


const App = () => {
  return (
    <>
      {/* <Student name="Elina" /> */}
       
        {/* <Student
        name="Elina"
        age={23}
        course="MCA"
        college="GITAM"
      /> */}

      {/* <Addition first={10}
      second={20}
      number={30}
      /> */}

      <StudentStatus isStudent={true} />


    </>
  )
}

export default App