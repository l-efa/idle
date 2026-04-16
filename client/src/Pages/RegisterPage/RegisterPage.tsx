import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";

import RegisterForm from "../../Components/RegisterForm/RegisterForm";
import { Box } from "@mui/material";
import {
  useRegisterUserMutation,
  useIsUserAvailableMutation,
} from "../../api/authApi";
import type { RegisterData } from "../../types/user";

// main register page function
function Register() {
  const [registerUser] = useRegisterUserMutation();
  const [isUserAvailable] = useIsUserAvailableMutation();

  const [registerData, setRegisterData] = useState<RegisterData>({
    email: "",
    username: "",
    password: "",
    password2: "",
  });

  // when register button pressed
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    console.log(name);
    console.log(value);

    setRegisterData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("register inputs: ", registerData);

    if (registerData.password !== registerData.password2) {
      alert("Passwords do not match!");
      return;
    }

    try {
      // 1. check if username exists
      const userExists = await isUserAvailable({
        username: registerData.username,
      });

      console.log("user exists: ", userExists);

      if (userExists.data) {
        alert("Username is already in use!");
        return;
      }

      // 2. Create a new Firebase user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        registerData.email,
        registerData.password,
      );

      const user = userCredential.user;

      // 3. Get Firebase ID token
      const token = await user.getIdToken();

      console.log("id token", token);

      // 4. set user to database
      await registerUser({
        token: token,
        username: registerData.username,
      }).unwrap();

      // 5. redirect or reset form here
      setRegisterData({ email: "", username: "", password: "", password2: "" });
    } catch (error: any) {
      console.error("❌ Firebase registration error:", error.message);
      alert(error.message);
    }
  };

  return (
    <Box>
      <RegisterForm
        registerData={registerData}
        handleChange={handleChange}
        handleRegister={handleRegister}
      />
    </Box>
  );
}

export default Register;
