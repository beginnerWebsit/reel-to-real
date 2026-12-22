import { useForm, type SubmitHandler } from "react-hook-form";
import Input from "../shared/ui/Input";
import type { ILoginFrom } from "../shared/types/login.types";
import { Link, useNavigate } from "react-router";
import { loginUser } from "../shared/api/auth/login";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const Login = () => {
  const getUsers = async () => {
    const response = await axios.get(
      "https://6af57990f6270fa08d682029.mockapi.io/reel-to-real",
    );
    console.log(response);
    return response.data;
  };

  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ILoginFrom>();
  const onSubmit: SubmitHandler<ILoginFrom> = async (user) => {
    const matchedUser = await loginUser(user, users);
    if (matchedUser) navigate("/", { replace: true });
  };
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-175 bg-surface-default shadow-lg p-6 flex flex-col items-center gap-5">
        <h1 className="text-3xl text-primary font-second text-center">Login</h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-150 w-full flex flex-col gap-4"
        >
          <div>
            <Input
              type="email"
              placeholder="Enter email"
              {...register("email", {
                required: "This field is required",
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-[14px]">
                {errors.email?.message}
              </p>
            )}
          </div>
          <div>
            <Input
              type="password"
              placeholder="Enter your password"
              {...register("password", { required: "This field is required" })}
            />
            {errors.password && (
              <p className="text-red-500 text-[14px]">
                {errors.password?.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="rounded-lg bg-accent p-4 w-full text-surface-default hover:opacity-70 duration-200 cursor-pointer"
            disabled={isSubmitting}
          >
            Login
          </button>
        </form>
        <Link
          to={"/register"}
          className="text-accent hover:opacity-50 duration-300"
        >
          Don't have an account? Register
        </Link>
      </div>
    </div>
  );
};

export default Login;
