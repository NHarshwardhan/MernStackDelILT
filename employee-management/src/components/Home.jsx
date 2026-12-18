// import { useQuery } from "@tanstack/react-query"

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useSearchStream } from "../hooks/useSearchStream";

// import { useMutation } from "@tanstack/react-query";


// function Home() {

//   const fetchUsers = async()=>{
//         const response = await fetch("https://jsonplaceholder.typicode.com/users")

//         if(!response.ok) throw new Error("Failed to fetch users") 

//         return response.json()   
//   }

//   const {data, isLoading, isError, error} =  
//                              useQuery({ 
//                                    queryKey :"users" , 
//                                    queryFn: fetchUsers,
//                                    staleTime:60000

//                                   })

//    if(isLoading) return <h2>Loading users....</h2>
//    if(isError) return <h2>Error: {error.message}</h2>

//   return (
//     <div>
//             <h1>User Management</h1>
//             {
//                 data.map(user =>(
//                     <li key={user.id}>{user.name} - {user.email}</li>
//                 ))
//             }
//     </div>
//   )
// }

// export default Home


// ===useMutation===================


// function Home() {

//   const updateCustomer = async (customer) => {

//     const response = await fetch("https://jsonplaceholder.typicode.com/users/1", {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(customer)
//     });

//     if (!response.ok) throw new Error("Unable to update customer");

//     return response.json();

//   };


//   const mutation = useMutation({ mutationFn: updateCustomer })

//   const handleUpdate = () => {
//      mutation.mutate({ name: "peter parker", email: 'peter@abcbank.com' })
//   }




//   return (
//     <div>
//       <h2>Update Customer</h2>
//       <button onClick={handleUpdate} >
//           {mutation.isPending ? "updating....":"Update Customer"}
//       </button>

//       {mutation.isSuccess && <p style={{color:"green"}}>customer updated successfully</p>}
//       {mutation.isError && <p style={{color:"red"}}>Error: {mutation.error.message}</p>}

//     </div>
//   )
// }

// export default Home


// =====Pagination==================

// const fetchTransactions = async (page) => {
//   const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=5`);
//   if (!res.ok) throw new Error("Unable to fetch transactions");
//   return res.json();
// };

// function Home() {

//   const [page, setPage] = useState(1);

//   const { data, isPending, isError, error, isFetching } = useQuery({
//         queryKey: ["transactions", page],

//         queryFn: () => fetchTransactions(page),
        
//         placeholderData: keepPreviousData
//   });

//   if (isPending) return <p>Loading transactions...</p>;
//   if (isError) return <p>Error: {error.message}</p>;

//   return (
//     <div>
//       <h2>ABC Bank Transaction History</h2>
     
//       {data.map(t => <p key={t.id}>Transaction ID: {t.id} - {t.title}</p>)}
     
     
     
//       <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>

//        <span> Page {page} </span>

//       <button onClick={() => setPage(page + 1)}>Next</button>


//       {isFetching && <p>Fetching next page...</p>}


//     </div>
//   )
// }

// export default Home


function Home() {

  const [input, setInput] = useState("");
  const { searchTerm, handleSearch } = useSearchStream();

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);
    
    handleSearch(value);
  };

  return (
    <div>
      <h2>ABC Bank Transaction Search</h2>
      
      <input value={input} onChange={handleChange}
        placeholder="Enter transaction ID or name" />
      
      <p>Typed Value: {input}</p>
      
      <p>Processed Search Value: {searchTerm}</p>
    
    </div>
  );
};


export default Home