import { useForm, type SubmitHandler } from "react-hook-form";
import type { IRegisterForm } from "../shared/types/register.types";
import Input from "../shared/ui/Input";
import { registerUser } from "../shared/api/auth/register";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router";

const Register = () => {
  const navigate = useNavigate();
  const getUsers = async () => {
    const response = await axios.get(
      "https://6af57990f6270fa08d682029.mockapi.io/reel-to-real",
    );
    console.log(response);
    return response.data;
  };
  let res = null;

  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError
  } = useForm<IRegisterForm>();
  const onSubmit: SubmitHandler<IRegisterForm> = async (user) => {
    res = registerUser(user, users);
    try {
      await res;
      navigate("/login", { replace: true });
    } catch (error) {
      setError("email", {
        type: "server",
        message:
          error instanceof Error ? error.message : "Failed to register user",
      });
    }
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-175 bg-surface-default shadow-lg p-6 flex flex-col items-center gap-5">
        <h1 className="text-3xl text-primary font-second text-center">
          Register
        </h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-150 w-full flex flex-col gap-4"
        >
          <div>
            <Input
              type="text"
              placeholder="Enter your name"
              {...register("name", { required: "This filed is required" })}
            />
          </div>
          <div>
            <Input
              type="email"
              placeholder="Enter email"
              {...register("email", {
                required: "This field is required",
                pattern: {
                  value:
                    /[a-z0-9\._%+!$&*=^|~#%'`?{}/\-]+@([a-z0-9\-]+\.){1,}([a-z]{2,16})/,
                  message: "Incorrect email",
                },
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
              {...register("password", {
                required: "This field is required",
                minLength: {
                  value: 8,
                  message: "Your password to short",
                },
              })}
            />
            {errors.password && (
              <p className="text-red-500 text-[14px]">
                {errors.password?.message}
              </p>
            )}
          </div>
          <div>
            <Input
              type="password"
              placeholder="Complete your password"
              {...register("completePassword", {
                required: "This field is required",
                validate: (value, formValues) =>
                  value === formValues.password || "Password do not match",
              })}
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
            Register
          </button>
        </form>
        {/* {res ? (
          <div className="bg-[rgba(0,0,0,0.5)] z-10">
            <div className="bg-surface-default rounded-lg p-10 z-12">
              <h2>{res}</h2>
              <Link
                to={"/login"}
                className="rounded-lg bg-accent p-4 w-full text-surface-default hover:opacity-70 duration-200 cursor-pointer"
              >
                Go to login
              </Link>
            </div>
          </div>
        ) : (
          <p className="text-red-500 text-[14px]">
            This email is already linked to another account.
          </p>
        )} */}
      </div>
    </div>
  );
};

export default Register;
