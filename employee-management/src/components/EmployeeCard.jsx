

// const EmployeeCard = (props) => {
//   return (
//      <div>
//             <h3>{props.name}</h3>
//             <p>Department: {props.department}</p>
//             <p>Salary: ₹{props.salary}</p>
//     </div>
//   )
// }

// export default EmployeeCard


// Destructure

// const EmployeeCard = (props) => {
   
//   const {name,department, salary} = props 
//   return (
//      <div>
//             <h3>{name}</h3>
//             <p>Department: {department}</p>
//             <p>Salary: ₹{salary}</p>
//     </div>
//   )
// }


// export default EmployeeCard


// function parameter destructure

const EmployeeCard = ({name,department, salary}) => {

  // Event Listener without parameter
  const greetCustomer = ()=>{
          console.log('Welcome To Employee Card')
  }  

// Event Listener with parameter
  const showCustomerName = (name)=>{
           alert(name)
  }

  return (
     <div>
            <h3>{name}</h3>
            <p>Department: {department}</p>
            <p>Salary: ₹{salary}</p>

            <button onClick={greetCustomer} >click here</button>
            <button onClick={()=>showCustomerName(name)} >click here to get my name</button>
    </div>
  )
}


export default EmployeeCard
/*
 In REACT, each component by default have a props object

 props = {
     name : Rahul
     department:"IT"
     salary: 40000
 
 }
 
 console.log(props.name)

*/



