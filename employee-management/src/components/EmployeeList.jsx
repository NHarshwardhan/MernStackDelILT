

const EmployeeList = (props)=> {
  return (
    <div>
        {
            props.employees.map( (emp)=>(

                 <li key={emp.id}>{emp.name}</li>
            ))
        }
    </div>
  )
}

export default EmployeeList

/*
  props = {
  
    employees = [
            { id: 1, name: "Rahul", department: "IT", salary: 40000 },
            { id: 2, name: "Priya", department: "HR", salary: 35000 },
            { id: 3, name: "Amit", department: "Finance", salary: 45000 }
        ];
  }

*/