import { useState } from "react";
import EmployeeList from "./components/EmployeeList";

const App = () => {

     const employees = [
        { id: 1, name: "Rahul", department: "IT", salary: 40000 },
        { id: 2, name: "Priya", department: "HR", salary: 35000 },
        { id: 3, name: "Amit", department: "Finance", salary: 45000 }
    ];

    return (
           
      <EmployeeList employees ={employees}/>
      
    ); 
};
export default App