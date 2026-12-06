import { createContext } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {

    const username = "Razan";

    return (
        <UserContext.Provider value={username}>
            {children}
        </UserContext.Provider>

    )

}