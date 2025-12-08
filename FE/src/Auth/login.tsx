import * as React from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

type Inputs = {
  userName: string;
  password: string;
};

const Login: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data, "Data preloaded....");
  };

  return (
    <div>
      <h5>Login</h5>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label>User Name</label>
          <input
            type="text"
            {...register("userName", {
              required: "Username is required",
              minLength: {
                value: 3,
                message: "Username must be at least 3 characters",
              },
            })}
          />
          {errors.userName && (
            <span style={{ color: "red" }}>{errors.userName.message}</span>
          )}

          <label>password</label>
          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
          />
          {errors.password && (
            <span style={{ color: "red" }}>{errors.password.message}</span>
          )}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
