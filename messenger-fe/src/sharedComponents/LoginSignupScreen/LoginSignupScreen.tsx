import {
  Button,
  Grid,
  IconButton,
  Paper,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useEffect, useState } from "react";
import { emailRegex, passwordRegex } from "../../utilities/regex";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
//eslint-disable-next-line
function LoginSignupScreen(props: any) {
  const {
    isSignup,
    email,
    emailError,
    password,
    passwordError,
    cPassword,
    onEmailChange,
    onPasswordChange,
    onCPasswordChange,
    setEmailError,
    setPasswordError,
    onSignup,
    onLogin,
  } = props;
  const theme = useTheme();
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [fieldType, setFieldType] = useState<"text" | "password">("password");
  const navigate = useNavigate();
  useEffect(() => {
    if ((email?.trim() === "" || email?.trim() === " ") && isFocused) {
      setEmailError(true);
    } else if (
      email &&
      email?.length > 0 &&
      !emailRegex.test(email) &&
      isFocused
    ) {
      setEmailError(true);
    } else if (
      email &&
      email?.length > 0 &&
      emailRegex.test(email) &&
      isFocused
    ) {
      setEmailError(false);
    } else {
      setEmailError(false);
      setIsFocused(false);
    }
    if ((password?.trim() === "" || password?.trim() === " ") && isFocused) {
      setPasswordError(true);
    } else if (
      password &&
      password?.length > 0 &&
      !passwordRegex.test(password) &&
      isFocused
    ) {
      setPasswordError(true);
    } else if (
      password &&
      password?.length > 0 &&
      passwordRegex.test(password) &&
      isFocused
    ) {
      setPasswordError(false);
    } else {
      setPasswordError(false);
      setIsFocused(false);
    }
    //eslint-disable-next-line
  }, [email, password, cPassword, isFocused]);

  return (
    <Grid
      container
      width={"100%"}
      height={"100vh"}
      justifyContent={"center"}
      alignItems={"center"}
      bgcolor={theme.palette.secondary.dark}
    >
      <Grid
        item
        display="flex"
        xs={12}
        md={4}
        flexDirection="column"
        alignItems={"center"}
        component={Paper}
        variant="elevation"
        gap={1}
        p={3}
      >
        <Typography variant="h5">Dont have an account?</Typography>
        <TextField
          size="small"
          value={email}
          onChange={onEmailChange}
          fullWidth
          placeholder="Enter your email"
          error={emailError}
          helperText={emailError ? "Please enter a valid email" : null}
          onFocus={() => {
            setIsFocused(true);
          }}
        />
        <TextField
          type={fieldType}
          onFocus={() => {
            setIsFocused(true);
          }}
          size="small"
          value={password}
          onChange={onPasswordChange}
          fullWidth
          placeholder="Enter password"
          error={passwordError}
          helperText={
            passwordError
              ? "Please enter a 8 letter password with atleast 2 special characters"
              : null
          }
          InputProps={{
            endAdornment: (
              <IconButton
                onClick={() => {
                  if (fieldType === "password") {
                    setFieldType("text");
                  } else {
                    setFieldType("password");
                  }
                }}
              >
                {fieldType === "password" ? (
                  <VisibilityIcon />
                ) : (
                  <VisibilityOffIcon />
                )}
              </IconButton>
            ),
          }}
        />
        {isSignup && (
          <TextField
            type={fieldType}
            onFocus={() => {
              setIsFocused(true);
            }}
            size="small"
            value={cPassword}
            onChange={onCPasswordChange}
            fullWidth
            placeholder="Confirm password"
            error={
              passwordError
                ? passwordError
                : password !== cPassword
                ? true
                : false
            }
            helperText={
              password !== cPassword
                ? "Your password and confirm password doesn't match"
                : null
            }
            InputProps={{
              endAdornment: (
                <IconButton
                  onClick={() => {
                    if (fieldType === "password") {
                      setFieldType("text");
                    } else {
                      setFieldType("password");
                    }
                  }}
                >
                  {fieldType === "password" ? (
                    <VisibilityIcon />
                  ) : (
                    <VisibilityOffIcon />
                  )}
                </IconButton>
              ),
            }}
          />
        )}
        <Button
          variant="contained"
          fullWidth
          disabled={
            isSignup
              ? emailError ||
                passwordError ||
                email?.trim() === "" ||
                email?.trim() === " " ||
                password?.trim() === "" ||
                password?.trim() === " " ||
                cPassword?.trim() === "" ||
                cPassword?.trim() === " "
              : emailError ||
                passwordError ||
                email?.trim() === "" ||
                email?.trim() === " " ||
                password?.trim() === "" ||
                password?.trim() === " "
          }
          onClick={() => {
            if (isSignup) {
              onSignup();
            }
            if (!isSignup) {
              onLogin();
            }
          }}
        >
          {isSignup ? "Signup" : "Signin"}
        </Button>
        <Button
          variant="outlined"
          color="secondary"
          fullWidth
          onClick={() => {
            if (isSignup) {
              navigate("/login");
            } else {
              navigate("/signup");
            }
          }}
        >
          {isSignup ? "Signin" : "Signup"}
        </Button>
      </Grid>
    </Grid>
  );
}

export default LoginSignupScreen;
