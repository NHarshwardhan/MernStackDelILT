import { useDispatch, useSelector } from "react-redux"
import { deposit, withdraw } from "../features/account/accountSlice"

function AccountBalance() {

  // useSelector is used to access redux store state
  
  /* state = {
          
             account =  { balance: 5000 }// state that i want to share across component      
              
     }, */

   const balance = useSelector((state)=> state.account.balance)  
   //balance = 5000

  // to trigger the redux store action , call useDispatch()
   const dispatch = useDispatch()
  
  
   return (
    <div>
            <h2>ABC BANK</h2>

            <p>Balance : <strong>$ {balance}</strong></p>

            <button onClick={()=>dispatch(deposit(1000))}>Deposit $1000</button>

            <button onClick={()=>dispatch(withdraw(500))}>withdraw $500</button>

    </div>
  )
}

export default AccountBalance