import { PublicClientApplication } from "@azure/msal-browser";

const clientId = import.meta.env.VITE_CLIENT_ID;
const tenantId = import.meta.env.VITE_TENANT_ID;
const permisos = ["api://" + clientId + "/acceso"];

const msalConfig = {
  auth: {
    clientId: clientId,
    authority: "https://login.microsoftonline.com/" + tenantId,
    redirectUri: window.location.origin
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false
  }
};

export const msalObj = new PublicClientApplication(msalConfig);

export async function prepararSesion() {
  await msalObj.initialize();
  const res = await msalObj.handleRedirectPromise();
  if (res && res.account) {
    msalObj.setActiveAccount(res.account);
  } else if (!msalObj.getActiveAccount()) {
    const cuentas = msalObj.getAllAccounts();
    if (cuentas.length > 0) {
      msalObj.setActiveAccount(cuentas[0]);
    }
  }
}

export function leerUsuario() {
  const cuenta = msalObj.getActiveAccount();
  if (!cuenta) return null;
  const { name, username, idTokenClaims } = cuenta;
  const roles = idTokenClaims?.roles || [];
  return {
    nombre: name || username,
    correo: username,
    roles: roles
  };
}

export function iniciarSesion() {
  msalObj.loginRedirect({ scopes: permisos });
}

export function cerrarSesion() {
  msalObj.logoutRedirect({ postLogoutRedirectUri: window.location.origin });
}

export async function obtenerToken() {
  try {
    const res = await msalObj.acquireTokenSilent({ scopes: permisos });
    return res.accessToken;
  } catch (err) {
    msalObj.acquireTokenRedirect({ scopes: permisos });
  }
}