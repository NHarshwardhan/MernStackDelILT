import {createAsyncThunk, createSlice } from "@reduxjs/toolkit"

export const fetchAccount = createAsyncThunk(
    
    "account/fetchAccount",
      async()=>{      
      const response =  await fetch("https://jsonplaceholder.typicode.com/users/1")
    
     if(!response.ok){
          throw new Error("unable to fetch account details")
     }

     return  await response.json()
   
})



const accountSlice = createSlice({
  name: "account",

  initialState: {
      balance: 2000, // state that i want to share across component  
      customer:null,
      loading: false,
      error: null    
  },

  reducers:{
         deposit:(state, action)=>{  // state = {balance: 5000 } , action :{DEPOSIT, payload: 2000}

               state.balance = state.balance + action.payload  // state.balance = 5000 + 2000 =  7000
         },
           
         withdraw:(state, action)=>{  // state = {balance: 5000 } , action :{WITHDRAW, payload: 2000}

               state.balance = state.balance - action.payload  // state.balance = 5000 + 2000 =  7000
         }
  },
  extraReducers:(builder)=>{
        builder
           .addCase(fetchAccount.pending, (state)=>{
                  state.loading = true
                  state.error = null
           })
           .addCase(fetchAccount.fulfilled,(state,action)=>{
                 state.loading = false
                 state.customer = action.payload
           })
            .addCase(fetchAccount.rejected,(state,action)=>{
                 state.loading = false
                 state.error = action.error.message
           })


  }
})




export const {deposit , withdraw} = accountSlice.actions
export default accountSlice.reducer