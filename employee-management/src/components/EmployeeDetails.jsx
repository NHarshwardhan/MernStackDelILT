import { Link, Outlet, useNavigate, useParams } from "react-router"
import { employees } from "../data/employee"

function EmployeeDetails() {
  
   const { id } = useParams() //id =1

   const navigate = useNavigate()

   //search for this id in existing data

   const employee= employees.find(emp => emp.id === Number(id))

   if (!employee) {
        return <p>Employee not found.</p>;
    }

  const BackToEmployees = ()=>{
         navigate('/employees')
  }  

  return (
    <div>
         <br />
              <h3>Employee Record No : {id}</h3>
             <nav>
                  <Link to="personal" state={{employeeInfo:employee}}  >Personal</Link> {" | "}
                  <Link to="address" state={{employeeInfo:employee}} >Address</Link> 
             </nav>

             {/* Render Nested/Child Route Component */}
             <Outlet/>
    </div>
  )
}

export default EmployeeDetails