import useAuth from "../../hooks/useAuth";
import GlobalLoader from "../GlobalLoader/GlobalLoader";
import {
  Alert,
  Button,
  CircularProgress,
  Divider,
  Grid,
  Snackbar,
  SnackbarCloseReason,
  Typography,
} from "@mui/material";
import { handleCloseSnackBar } from "../../utilities/handleCloseSnackBar";
import SocialSignups from "../SocialSIgnups/SocialSignups";
import { Email, Visibility, VisibilityOff } from "@mui/icons-material";
import FormInputField from "../FormInputField/FormInputField";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { checkCookie } from "../../utilities/checkCookie";

function Login() {
  const {
    username,
    email,
    password,
    cPassword,
    showPassword,
    setShowPassword,
    emailError,
    setEmailError,
    passwordError,
    setPasswordError,
    handleSetInputValue,
    loginBtnRef,
    loading,
    setOpenSnackBar,
    openSnackBar,
    setLoading,
    handleGoogleOnClick,
    handleLogIn,
    logInLoading,
  } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (checkCookie("access_token")) {
      navigate("/chats");
    } else {
      setLoading(false);
    }
    //eslint-disable-next-line
  }, []);
  return loading ? (
    <GlobalLoader />
  ) : (
    <>
      {openSnackBar && (
        <Snackbar
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          open={openSnackBar}
          autoHideDuration={6000}
          onClose={(
            e: Event | React.SyntheticEvent,
            reason: SnackbarCloseReason
          ) => {
            //e is passed for no reason
            return handleCloseSnackBar(setOpenSnackBar, reason, e);
          }}
        >
          <Alert
            onClose={() => {
              handleCloseSnackBar(setOpenSnackBar);
            }}
            severity="error"
          >
            There was an error signing in. Please try again
          </Alert>
        </Snackbar>
      )}
      <Grid
        container
        flexDirection="column"
        alignItems={"center"}
        justifyContent={"center"}
        pt={3}
        minHeight={"100vh"}
      >
        <Grid
          container
          flexDirection="column"
          maxWidth={"450px"}
          alignItems={"center"}
          gap={2}
        >
          <Typography variant="h5">Sign in with</Typography>
          <SocialSignups
            isLoginPage={true}
            handleGoogleOnClick={handleGoogleOnClick}
          />
          <Grid container alignItems="center" justifyContent={"space-between"}>
            <Grid item xs={5.5}>
              <Divider />
            </Grid>
            <Grid item xs={0.5}>
              <Typography variant="body1" fontWeight="bold">
                OR
              </Typography>
            </Grid>
            <Grid item xs={5.5}>
              <Divider />
            </Grid>
          </Grid>
        </Grid>
        <Grid
          container
          flexDirection="column"
          maxWidth={"450px"}
          alignItems={"center"}
          gap={2}
        >
          <Typography variant="h5">Sign in with your email address</Typography>
          <Grid container flexDirection={"column"} gap={2}>
            <FormInputField
              fieldType="email"
              label={"Email"}
              value={email}
              setValue={handleSetInputValue}
              type={"email"}
              icon={<Email />}
              tooltipTitle={"We never share your email with anyone third party"}
              formFieldError={emailError}
              setFormFieldError={setEmailError}
              loginBtnRef={loginBtnRef}
            />

            <FormInputField
              fieldType="password"
              label={"Password"}
              value={password}
              setValue={handleSetInputValue}
              type={"password"}
              icon={<VisibilityOff />}
              showIcon={<Visibility />}
              tooltipTitle={
                "Password should have atleast 1 uppercase, 1 alphabet, 1 number, 1 lowercase, 1 special character and should be atleast 8 characters"
              }
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              formFieldError={passwordError}
              setFormFieldError={setPasswordError}
              loginBtnRef={loginBtnRef}
            />

            <Button
              disabled={
                !email ||
                !password ||
                !cPassword ||
                !username ||
                emailError ||
                passwordError ||
                logInLoading
              }
              variant="contained"
              sx={{ borderRadius: 2 }}
              onClick={handleLogIn}
            >
              {logInLoading ? (
                <CircularProgress color="secondary" size={20} />
              ) : (
                "Login"
              )}
            </Button>
            <Button
              disabled={logInLoading}
              variant="outlined"
              sx={{ borderRadius: 2 }}
              onClick={() => {
                navigate("/signup");
              }}
            >
              Don't have an account? Signup
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
}

export default Login;
