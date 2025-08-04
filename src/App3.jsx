//Video 066

function App() {
  const user = {
    username: "admin",
    firstName: "Admin",
    lastName: "User",
    email: "admin@gmail.com",
    role: "admin"
  }

  const isLoggedIn = false

  const age =  13

  if (age > 25) {
    console.log ("You are old enough to vote")
  } else {
    console.log ("You are not old enough to Vote")
  }

  console.log(age > 25 ? "You can vote" : `You are ${age} years old, you can't vote yet`)

  return (
    <>
    {isLoggedIn ? (
      <div>
        <h3>Name: <b>{user.firstName} {user.lastName}</b></h3>
        <p>Username: <b>{user.username}</b></p>
        <p>Email: <b>{user.email}</b></p>
      </div>
    ) : (
      <div>
        <p>Please Log In.......</p>
      </div>
    ) }
      
     
    </>
  )
}

export default App
