import type { ChangeEvent, FormEvent } from "react";
import React from "react";
import IdleButton from "../Buttons/IdleButton";
import type { RegisterData } from "../../types/user";

interface RegisterFormProps {
  registerData: RegisterData;
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleRegister: (e: FormEvent<HTMLFormElement>) => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({
  registerData,
  handleChange,
  handleRegister,
}) => {
  return (
    <div className="register-container">
      <form onSubmit={handleRegister} className="register-form">
        <h2 className="register-text">Register</h2>
        <input
          type="text"
          placeholder="Email"
          className="register-input"
          onChange={handleChange}
          value={registerData.email}
          name="email"
        />
        <input
          type="text"
          placeholder="Username"
          className="register-input"
          onChange={handleChange}
          value={registerData.username}
          name="username"
        />
        <input
          type="password"
          placeholder="Password"
          className="register-input"
          onChange={handleChange}
          value={registerData.password}
          name="password"
        />
        <input
          type="password"
          placeholder="Confirm password"
          className="register-input"
          onChange={handleChange}
          value={registerData.password2}
          name="password2"
        />
        <IdleButton
          type="submit"
          sx={{
            backgroundColor: "white",
            color: "black",
            fontWeight: "bold",
            px: 10,
            borderRadius: 10,
          }}
        >
          Register
        </IdleButton>
      </form>
    </div>
  );
};

export default RegisterForm;
