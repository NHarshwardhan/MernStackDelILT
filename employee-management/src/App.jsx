import { Navigate, Route, Routes } from "react-router";
import Menu from "./pages/Menu";
import Home from "./components/Home";
import EmployeeDetails from "./components/EmployeeDetails";
import PersonalDetails from "./components/PersonalDetails"
import AddressDetails from "./components/AddressDetails"
import AccountBalance from "./components/AccountBalance";
import { useTheme } from "./context/ThemeContext";
import Employees from "./components/Employees";

const App = () => {
   
    const {theme} = useTheme()
     
        
  return (

    <div style={{
        background: theme === "light" ? "#ffffff" : "#222222",
        color: theme === "light" ? "#000000" : "#ffffff",
        padding: "20px"
      }}>
      <h1>Employee Management System</h1>
      <Menu/>   
      <Routes>
         <Route path="/" element={<Home/>} />
         <Route path="/employees" element={<Employees/>} />
         <Route path="/account" element={<AccountBalance/>}/>
         
         {/* localhost:5173/employee-details/1 */}
         <Route path="/employee-details/:id" element={<EmployeeDetails/>}>
                
                {/* child route */}

                 <Route path="personal" element={<PersonalDetails/>} />
                 <Route path="address" element={<AddressDetails/>}/>

         </Route>
         <Route path="*" element={<Navigate to="/" replace/>}/>
         
      </Routes>

    </div>

  );
};
export default App