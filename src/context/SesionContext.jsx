import { createContext, useContext, useState } from 'react';
import { leerUsuario, iniciarSesion, cerrarSesion } from '../auth/msal';

const SesionContext = createContext();

export function SesionProvider({ children }) {
  const [usuario] = useState(() => leerUsuario());

  return (
    <SesionContext.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
      {children}
    </SesionContext.Provider>
  );
}

export function useSesion() {
  return useContext(SesionContext);
}