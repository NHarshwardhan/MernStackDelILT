import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchAccount } from "../features/account/accountSlice"

function CustomerDetails() {
  
 const {customer, loading, error} =  useSelector((state)=>state.account)  

 const dispatch  = useDispatch()

 useEffect(()=>{
       dispatch(fetchAccount())
 },[dispatch])


 if(loading) return <p>Loading customer details....</p>
 if(error) return  <p>Error: {error}</p>

  return (
    <div>
          <h2>Customer Details</h2>
          <p>Name: {customer && customer.name}</p>
          <p>Email: {customer && customer.email}</p>
    </div>
  )
}

export default CustomerDetails