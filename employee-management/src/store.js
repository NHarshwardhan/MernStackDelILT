import { configureStore } from "@reduxjs/toolkit";
import accountReducer from './features/account/accountSlice'
import { createLogger } from "redux-logger";


const logger = createLogger();

export const store = configureStore({
      reducer:{
         account: accountReducer        
      },

      middleware:(getDefaultMiddleware)=> 
          getDefaultMiddleware().concat(logger)
})