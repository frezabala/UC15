import { StyleSheet, Text, View } from 'react-native'
import React, { createContext, ReactNode, useContext, useState } from 'react'


interface IUser{
    nome: string;
}
interface IUserContext{
    user: IUser | null;
    setUser :React.Dispatch<React.SetStateAction<IUser | null>>;
}

const UserContext = createContext<IUserContext | undefined>(undefined);


export const useUser = (): IUserContext => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser deve ser usado dentro de um UsuarioProvider");
  }
  return context;
}

export const UsuarioProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<IUser | null>(null); // começa sem usuário logado

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};