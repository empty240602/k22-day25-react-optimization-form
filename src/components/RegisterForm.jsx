import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerSchema } from "../schemas/registerSchemas";
import { useNavigate } from "react-router";

export function RegisterForm() {
  let navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    alert("Register Successfully");
    navigate("/products");
  };

  return (
    <div className="flex justify-center items-center bg-slate-100 px-4 min-h-screen">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6 bg-white shadow-lg p-8 rounded-2xl w-full max-w-md"
      >
        <div className="space-y-2 text-center">
          <h1 className="font-bold text-slate-800 text-2xl">Create Account</h1>
          <p className="text-slate-500 text-sm">Register to get started</p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block font-medium text-slate-700 text-sm"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            {...register("email")}
            className="px-4 py-3 border border-slate-300 focus:border-blue-500 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 w-full transition"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="block font-medium text-slate-700 text-sm"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            {...register("password")}
            className="px-4 py-3 border border-slate-300 focus:border-blue-500 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 w-full transition"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="cfm"
            className="block font-medium text-slate-700 text-sm"
          >
            Confirm Password
          </label>
          <input
            id="cfm"
            type="password"
            placeholder="Confirm your password"
            {...register("confirmPassword")}
            className="px-4 py-3 border border-slate-300 focus:border-blue-500 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 w-full transition"
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          disabled={isSubmitting}
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 px-4 py-3 rounded-lg w-full font-semibold text-white transition disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Loading..." : "Register"}
        </button>

        <p className="text-slate-500 text-sm text-center">
          Already have an account?{" "}
          <span className="font-medium text-blue-600 hover:underline cursor-pointer">
            Sign in
          </span>
        </p>
      </form>
    </div>
  );
}
