import * as React from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

type Inputs = {
  name: string;
  email: string;
};

const SignUp: React.FC = () => {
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
      <h5>SignUp</h5>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label>Name</label>
          <input
            type="text"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters",
              },
            })}
          />
          {errors.name && (
            <span style={{ color: "red" }}>{errors.name.message}</span>
          )}

          <label>Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              minLength: {
                value: 6,
                message: "Email must be at least 6 characters",
              },
            })}
          />
          {errors.email && (
            <span style={{ color: "red" }}>{errors.email.message}</span>
          )}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
