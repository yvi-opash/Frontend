import useFetchAllData from "./hooks/useFetchAllUsers";
import Users from "./Users"

  interface User {
  id: number;
  name: string;
}


function App() {


const { data } = useFetchAllData<User[]>(
  "https://jsonplaceholder.typicode.com/users"
);

  return (
    <>
   
      {data && (
        <ul>
          {data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
      <Users/>
    </>
  )
}

export default App
