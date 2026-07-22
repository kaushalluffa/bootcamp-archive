import jwtDecode from "jwt-decode";

export const checkCookie = (cookieName: string) => {
  const cookies = document.cookie.split(";");
  for (const cookie of cookies) {
    const [name] = cookie.trim().split("=");
    if (name === cookieName) {
      return true; // Cookie exists
    }
  }
  return false; // Cookie doesn't exist
};
export const getCookie = (name: string) => {
  const value = `; ${document?.cookie}`;
  const parts = value?.split(`; ${name}=`);
  if (parts?.length === 2) {
    return parts?.pop()?.split(";")?.shift();
  }
};
export const loggedInUser = getCookie("access_token");
//eslint-disable-next-line
export const loggedUserInfo: any = loggedInUser
  ? jwtDecode(loggedInUser as string)
  : null;
