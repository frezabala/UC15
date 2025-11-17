import { StyleSheet, Text, View } from "react-native";
import React, { createContext, useState, useContext, ReactNode } from "react";

interface iTema {
  temaEscuro: boolean;
  setTemaEscuro: React.Dispatch<React.SetStateAction<boolean>>;
}

const TemaContext = createContext<iTema | undefined>(undefined);

export const useTema = (): iTema => {
  const context = useContext(TemaContext);
  if (!context) {
    throw new Error("useTema deve ser usado dentro de um TemaProvider");
  }
  return context;
};

export const TemaProvaider = (props: { children: ReactNode }) => {
  const [temaEscuro, setTemaEscuro] = useState(false);
  return (
    <TemaContext.Provider value={{ temaEscuro, setTemaEscuro }}>
      {props.children}
    </TemaContext.Provider>
  );
};
