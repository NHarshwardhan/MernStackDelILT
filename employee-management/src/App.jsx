import { Navigate, Route, Routes } from "react-router";
import Menu from "./pages/Menu";
import Home from "./components/Home";
import Employees from "./components/Employees";
import EmployeeDetails from "./components/EmployeeDetails";
import PersonalDetails from "./components/PersonalDetails"
import AddressDetails from "./components/AddressDetails"
import PageNotFound from "./components/PageNotFound";
import AccountBalance from "./components/AccountBalance";
import CustomerDetails from "./components/CustomerDetails";
import Dashboard from "./components/Dashboard";
import { useTheme } from "./context/ThemeContext";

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
         <Route path="/" element={<Dashboard/>} />
         <Route path="/employees" element={<AccountBalance/>} />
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