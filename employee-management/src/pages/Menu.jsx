import { Link, NavLink } from "react-router"
import { useTheme } from "../context/ThemeContext"

function Menu() {

    const {toggle , toggleTheme} = useTheme()

  return (
        
      
      
       <nav>
           <NavLink
                to="/"
                className={({ isActive }) =>
                    isActive ? "active" : ""
                }
            >
                Home
            </NavLink>{" | "}
            <NavLink
                to="/employees"
                className={({ isActive }) =>
                    isActive ? "active" : ""
                }
            >
                Employees
            </NavLink>{" | "}

            <NavLink
                to="/about"
                className={({ isActive }) =>
                    isActive ? "active" : ""
                }
            >
                About
            </NavLink>

             <select onChange={()=>toggleTheme()}  >
                   <option value="light">Light</option>
                   <option value="dark">Dark</option>
             </select>

       </nav>
  )
}

export default Menu