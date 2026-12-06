import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { ThemeContext } from "../context/ThemeContext";

const Profile = () => {

    const username = useContext(UserContext);
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <>

            <div style={{
                backgroundColor: theme === "light" ? "#ffffff" : "#333333",
                color: theme === "light" ? "#333333" : "#ffffff",
        
            }}

            >

                <h2>Hello, {username}!</h2>
                <h3>Current Theme: {theme}</h3>

                <button onClick={toggleTheme}>
                    Toggle Theme
                </button>

            </div>
        </>
    );
}

export default Profile;

