import { useLocation } from "react-router"

function PersonalDetails() {

  //Access the data from state props
  const stateInfo =  useLocation()
  const {employeeInfo} = stateInfo.state
 
  return (
    <>
           <h2>Name : {employeeInfo.name}</h2>
           <h2>Email: {employeeInfo.email}</h2>
           <h2>Phone: {employeeInfo.phone}</h2>
        
    </>
  )
}

export default PersonalDetails