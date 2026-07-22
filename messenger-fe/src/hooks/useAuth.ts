import { useMutation } from "@apollo/client";
import { LOGIN, SIGNUP } from "../apollo/mutations/mutations";
import { client } from "../apollo/clients/clients";
import { useState, useRef, useEffect } from "react";
import { checkCookie } from "../utilities/checkCookie";
import { useNavigate } from "react-router-dom";
export default function useAuth() {
  const [
    signUp,
    { data: signUpData, loading: signUpLoading, error: signUpError },
  ] = useMutation(SIGNUP, { client: client });
  const [logIn, { data: logInData, loading: logInLoading, error: logInError }] =
    useMutation(LOGIN, { client: client });
  const signupBtnRef = useRef<HTMLButtonElement | null>(null);
  const loginBtnRef = useRef<HTMLButtonElement | null>(null);
  const [username, setUsername] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [cPassword, setCPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [passwordError, setPasswordError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [confirmPasswordError, setConfirmPasswordError] =
    useState<boolean>(false);
  const [usernameError, setUsernameError] = useState<boolean>(false);
  const [openSnackBar, setOpenSnackBar] = useState<boolean>(false);
  const navigate = useNavigate();
  async function handleSignup() {
    setLoading(true);
    await signUp({ variables: { input: { email, password, username } } });
  }
  async function handleLogIn() {
    setLoading(true);
    await logIn({
      variables: { input: { email, password, logInBy: "EMAIL" } },
    });
  }
  function handleSetInputValue(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    fieldType: string
  ) {
    switch (fieldType) {
      case "username":
        if (!/^[a-zA-Z0-9_]{3,}$/.test(event?.target?.value)) {
          setUsernameError(true);
        }
        if (/^[a-zA-Z0-9_]{3,}$/.test(event?.target?.value)) {
          setUsernameError(false);
        }
        setUsername(event?.target?.value);
        break;
      case "email":
        if (
          !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*\.\w{2,4}$/.test(event?.target?.value)
        ) {
          setEmailError(true);
        }
        if (
          /^\w+([.-]?\w+)*@\w+([.-]?\w+)*\.\w{2,4}$/.test(event?.target?.value)
        ) {
          setEmailError(false);
        }
        setEmail(event?.target?.value);
        break;
      case "password":
        if (
          !/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&+=!*_]).{8,}$/.test(
            event?.target?.value
          )
        ) {
          setPasswordError(true);
        }
        if (
          /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&+=!*_]).{8,}$/.test(
            event?.target?.value
          )
        ) {
          setPasswordError(false);
        }
        setPassword(event?.target?.value);
        break;
      case "confirm_password":
        if (
          !/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&+=!*_]).{8,}$/.test(
            event?.target?.value
          ) ||
          password !== event?.target?.value
        ) {
          setConfirmPasswordError(true);
        }
        if (
          /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&+=!*_]).{8,}$/.test(
            event?.target?.value
          ) &&
          password === event?.target?.value
        ) {
          setConfirmPasswordError(false);
        }
        setCPassword(event?.target?.value);
        break;
      case "full_name":
        setFullName(event?.target?.value);
        break;
      default:
        null;
    }
  }
  useEffect(() => {
    if (signUpData && signUpData?.signUp && signUpData?.signUp?.success) {
      if (checkCookie("access_token")) {
        setLoading(false);
        navigate("/chats");
      } else {
        setLoading(false);
      }
    }
    //eslint-disable-next-line
  }, [signUpData]);
  useEffect(() => {
    if (logInData && logInData?.login && logInData?.login?.success) {
      if (checkCookie("access_token")) {
        setLoading(false);
        navigate("/chats");
      } else {
        setLoading(false);
      }
    }
    //eslint-disable-next-line
  }, [logInData]);
  useEffect(() => {
    if (signUpError) {
      setOpenSnackBar(true);
    } else {
      setOpenSnackBar(false);
    }
  }, [signUpError]);
  useEffect(() => {
    if (logInError) {
      setOpenSnackBar(true);
    } else {
      setOpenSnackBar(false);
    }
  }, [logInError]);
  function handleGoogleOnClick() {
    window.location.href = import.meta.env.VITE_GOOGLE_LOGIN;
  }
  return {
    signUp,
    signUpData,
    signUpLoading,
    signUpError,
    username,
    setUsername,
    fullName,
    setFullName,
    email,
    setEmail,
    password,
    setPassword,
    cPassword,
    setCPassword,
    showPassword,
    setShowPassword,
    emailError,
    setEmailError,
    passwordError,
    setPasswordError,
    confirmPasswordError,
    setConfirmPasswordError,
    usernameError,
    setUsernameError,
    handleSignup,
    handleSetInputValue,
    signupBtnRef,
    loading,
    setLoading,
    setOpenSnackBar,
    openSnackBar,
    handleGoogleOnClick,
    handleLogIn,
    logIn,
    logInData,
    logInLoading,
    logInError,
    loginBtnRef,
  };
}
