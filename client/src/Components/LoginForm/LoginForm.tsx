import { Link } from "react-router-dom";

import IdleButton from "../Buttons/IdleButton";
import { Box } from "@mui/material";
import type { LoginFormData } from "../../types/user";

interface LoginFormProps {
  loginData: LoginFormData;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  isLoading: boolean;
}

// login container only (not the whole page)
const LoginForm: React.FC<LoginFormProps> = ({
  loginData,
  onSubmit,
  onChange,
  isLoading,
}) => {
  return (
    <Box>
      <form onSubmit={onSubmit} className="login-form">
        <h2 className="login-text">Login</h2>
        <input
          type="text"
          value={loginData.username}
          placeholder="Username"
          onChange={onChange}
          name="username"
          className="login-input"
        />
        <input
          type="password"
          value={loginData.password}
          placeholder="Password"
          onChange={onChange}
          name="password"
          className="login-input"
        />
        {!isLoading && (
          <IdleButton
            type="submit"
            sx={{
              fontWeight: "bold",
            }}
          >
            Login
          </IdleButton>
        )}
        <p className="login-form-register-text">
          Don't have an account?{" "}
          <Link to="/register" className="login-form-register-text2">
            Register
          </Link>
        </p>
      </form>
    </Box>
  );
};

export default LoginForm;
