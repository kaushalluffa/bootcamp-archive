import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { checkCookie } from "../../utilities/checkCookie";
import {
  Divider,
  Grid,
  Typography,
  Button,
  CircularProgress,
  Snackbar,
  Alert,
  SnackbarCloseReason,
} from "@mui/material";
import SocialSignups from "../SocialSIgnups/SocialSignups";
import useAuth from "../../hooks/useAuth";
import { Abc, Email, Visibility, VisibilityOff } from "@mui/icons-material";
import FormInputField from "../FormInputField/FormInputField";
import { Person } from "@mui/icons-material";
import GlobalLoader from "../GlobalLoader/GlobalLoader";
import { handleCloseSnackBar } from "../../utilities/handleCloseSnackBar";

function Signup() {
  const {
    signUpLoading,
    username,
    fullName,
    email,
    password,
    cPassword,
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
    setOpenSnackBar,
    openSnackBar,
    setLoading,
    handleGoogleOnClick,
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
            There was an error signing up the user. Please try again
          </Alert>
        </Snackbar>
      )}
      <Grid container flexDirection="column" alignItems={"center"} pt={3}>
        <Grid
          container
          flexDirection="column"
          maxWidth={"450px"}
          alignItems={"center"}
          gap={2}
        >
          <Typography variant="h5">Sign up for free</Typography>
          <SocialSignups handleGoogleOnClick={handleGoogleOnClick} />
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
          <Typography variant="h5">Sign up with your email address</Typography>
          <Grid container flexDirection={"column"} gap={2}>
            <FormInputField
              fieldType="username"
              icon={<Person />}
              label="Username"
              value={username}
              setValue={handleSetInputValue}
              type={"text"}
              tooltipTitle={
                "Username should be unique and minimum of three characters and only _ can be used as special character"
              }
              formFieldError={usernameError}
              setFormFieldError={setUsernameError}
              signupBtnRef={signupBtnRef}
            />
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
              signupBtnRef={signupBtnRef}
            />
            <FormInputField
              fieldType="full_name"
              label={"Full Name"}
              value={fullName}
              setValue={handleSetInputValue}
              type={"text"}
              icon={<Abc />}
              tooltipTitle={"Your full display name. This field is optional"}
              formFieldError={false}
              setFormFieldError={() => false}
              signupBtnRef={signupBtnRef}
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
              signupBtnRef={signupBtnRef}
            />
            <FormInputField
              fieldType="confirm_password"
              label={"Confirm Password"}
              value={cPassword}
              setValue={handleSetInputValue}
              type={"password"}
              icon={<VisibilityOff />}
              showIcon={<Visibility />}
              tooltipTitle={
                "Confirm password should be matching to the password"
              }
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              formFieldError={confirmPasswordError}
              setFormFieldError={setConfirmPasswordError}
              signupBtnRef={signupBtnRef}
            />
            <Button
              disabled={
                !email ||
                !password ||
                !cPassword ||
                !username ||
                emailError ||
                passwordError ||
                confirmPasswordError ||
                usernameError ||
                signUpLoading
              }
              variant="contained"
              sx={{ borderRadius: 2 }}
              onClick={handleSignup}
            >
              {signUpLoading ? (
                <CircularProgress color="secondary" size={20} />
              ) : (
                "Sign Up"
              )}
            </Button>
            <Button
              disabled={signUpLoading}
              variant="outlined"
              sx={{ borderRadius: 2 }}
              onClick={() => {
                navigate("/login");
              }}
            >
              Already have an account? Login
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
}

export default Signup;
