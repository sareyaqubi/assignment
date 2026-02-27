import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../validation/registerSchema";
import InputField from "./InputField";
import { useNavigate } from "react-router-dom";

function RegisterForm() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    navigate("/success");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit(onSubmit)}>
      <h2>Register</h2>

      <InputField
        label="Full Name"
        name="fullName"
        register={register}
        error={errors.fullName}
      />

      <InputField
        label="Email"
        type="email"
        name="email"
        register={register}
        error={errors.email}
      />

      <InputField
        label="Password"
        type="password"
        name="password"
        register={register}
        error={errors.password}
      />

      <InputField
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        register={register}
        error={errors.confirmPassword}
      />

      <div className="checkbox-group">
        <label>
          <input type="checkbox" {...register("terms")} />
          I accept Terms & Conditions
        </label>
        {errors.terms && <p className="error">{errors.terms.message}</p>}
      </div>

      <button type="submit">Register</button>
    </form>
  );
}

export default RegisterForm;
