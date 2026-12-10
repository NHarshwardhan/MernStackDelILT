const btnAdd = document.querySelector("#addBtn")
const btnRemove = document.querySelector("#removeBtn")

btnAdd.addEventListener('click',()=>{
   
    const employeeNameBox =  document.querySelector("#employeeName")
    const nameValue = employeeNameBox.value  // peter

    // store the data into localstorage
    sessionStorage.setItem("username",nameValue)

    // Create New li Element
    const liNode = document.createElement("li") //<li> </li>
    liNode.textContent = nameValue // <li>Peter</li>

    //append 
    const ulNode = document.querySelector("#employeeList")
    ulNode.appendChild(liNode)
    employeeNameBox.value =""



})

btnRemove.addEventListener('click',()=>{
      sessionStorage.removeItem('username')
})
