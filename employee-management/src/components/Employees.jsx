import { useEffect, useState } from "react"

function Employees() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    //   making api call

    const loadUsers = async () => {
      let response = await fetch('https://abc-bank-api.vercel.app/api/customers')
      let data = await response.json()

      setUsers(data)
      setLoading(false)

    }
    loadUsers()
  }, [])

  // if(loading){
  //    return <p>Loading....</p>
  // }
  return (
    <>
      <ul>
       { loading &&  <p>Loading....</p>}

       {
         users && users.map((u) => (
                <li key={u.id}>{u.name} - {u.email}</li>
            ))
       }


      </ul>

    </>
  )
}

export default Employees