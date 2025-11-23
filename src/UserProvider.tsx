import React, { createContext, useState, type ReactNode } from "react";

interface UserContextType {
  user: string;
  setUser: React.Dispatch<React.SetStateAction<string>>;
  funds: number;
  setFunds: React.Dispatch<React.SetStateAction<number>>;
}
export const UserContext = createContext<UserContextType|null>(null);

export function UserProvider({children}: {children: ReactNode}) {
    const [user, setUser] = useState<string>("");
    const [funds, setFunds] = useState<number>(0);
    return (
        <UserContext.Provider value={{user, setUser, funds, setFunds}}>
            {children}
        </UserContext.Provider>
    );
}