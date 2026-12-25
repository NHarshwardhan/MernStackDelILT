import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { Provider } from 'react-redux'
import { store } from './store.js'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'


const queryClient = new QueryClient();



createRoot(document.getElementById('root')).render(
   <Provider store={store}>
    <BrowserRouter>    
       <ThemeProvider>         
             <QueryClientProvider client={queryClient}>

                  
                           
                           <App />

                

              </QueryClientProvider>
       </ThemeProvider> 
    </BrowserRouter>
   </Provider>
)
