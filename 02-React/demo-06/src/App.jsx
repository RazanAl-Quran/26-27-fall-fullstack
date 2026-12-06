import Parent from "./components/Parent";
import { ThemeProvider } from "./context/ThemeContext";
import { UserProvider } from "./context/UserContext";

function App() {

  return (
    <>

      <UserProvider>
        <ThemeProvider>

          <Parent />

        </ThemeProvider>

      </UserProvider>
    </>
  )
}

export default App;


