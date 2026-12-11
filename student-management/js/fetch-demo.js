const employees = [
    { id: 1, name: "Rahul", department: "IT", salary: 40000 },
    { id: 2, name: "Priya", department: "HR", salary: 35000 },
    { id: 3, name: "Amit", department: "IT", salary: 50000 },
    { id: 4, name: "Neha", department: "Finance", salary: 45000 }
];


const employeeDetails = employees.map((emp, index)=> `${index+1} .${emp.name} works in ${emp.department}` )

console.log(employeeDetails)

// filter

const itEmployees = employees.filter( (emp,index)=> emp.department === "IT" )
console.log(itEmployees)

//reduce

const totalSalary = employees.reduce( (total , emp) => total + emp.salary,0)
console.log(totalSalary)
