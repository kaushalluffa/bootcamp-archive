import Cookies from "js-cookie";
import jwtDecode from "jwt-decode";
export const getCookie = (name: string) => {
  const value = `; ${document?.cookie}`;
  const parts = value?.split(`; ${name}=`);
  if (parts?.length === 2) {
    return parts?.pop()?.split(";")?.shift();
  }
};
function decodable(token: string) {
  try {
    const decoded = jwtDecode(token);
    if (decoded) {
      return true;
    } else {
      return false;
    }
  } catch {
    return false;
  }
}
export const getAccessToken = (): string => {
  const token: string = getToken();
  if (decodable(token)) {
    return token;
  } else {
    return "";
  }
};
function getToken(): string {
  if (Cookies.get("access_token")) {
    return Cookies.get("access_token") as string;
  } else {
    return localStorage.getItem("access_token") as string;
  }
}
