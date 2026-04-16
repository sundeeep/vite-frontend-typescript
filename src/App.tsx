import Button from "./components/atoms/Button";
import UserCard from "./components/molecules/UserCard";
import type { User } from "./types";

const usersData: User[] = [
  {
    id: 1,
    fullname: "Sundeeep Dasari",
    username: "sundeeep",
    email: "sundeeepdev@gmail.com",
    mobile: "6305309431",
    role: "admin",
    createdAt: "123456T56789"
  },
  {
    id: 2,
    fullname: "Suresh Dasari",
    username: "suresh",
    email: "suresh@gmail.com",
    mobile: "6305309432",
    role: "user",
    createdAt: "123456T56799"
  }
]

const App = () => {
  const handleClickOnButton = (): User => {
    return {
      id: 1,
      fullname: "Sundeeep Dasari",
      username: "sundeeep",
      email: "sundeeepdev@gmail.com",
      mobile: "6305309431",
      role: "admin",
      createdAt: "123456T56789"
    }
  }

  return (
    <div>
      <h1>Hello World</h1>
      <Button label={"Click me"} onClick={handleClickOnButton} />
      <div>
        {
          usersData?.map((user)=> (
            <UserCard key={user?.id} user={user}/>
          ))
        }
      </div>
    </div>
  )
}

export default App;