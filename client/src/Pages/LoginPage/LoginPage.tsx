import React, { useState } from "react";
import { Box } from "@mui/material";
import LoginForm from "../../Components/LoginForm/LoginForm";
import type { LoginFormData } from "../../types/user";
import { useLazyAuthTestQuery, useLoginMutation } from "../../api/authApi";

// main login function
function Login() {
  const [loginData, setLoginData] = useState<LoginFormData>({
    username: "",
    password: "",
  });

  const [login, { isLoading }] = useLoginMutation();
  const [testAuth] = useLazyAuthTestQuery();

  // when login button pressed
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("submit!");
    console.log("Sending to server: ", loginData);

    try {
      const result = await testAuth().unwrap();
      console.log("Auth test response:", result); // "ok!"
    } catch (error) {
      console.log(error);
    }

    try {
      const response = await login(loginData).unwrap();
      console.log("Login success", response);
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("e: ", e);
    const { name, value } = e.target;

    console.log(name);
    console.log(value);

    setLoginData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <Box>
      <LoginForm
        loginData={loginData}
        onSubmit={handleSubmit}
        onChange={handleChange}
        isLoading={isLoading}
      />
    </Box>
  );
}

export default Login;
