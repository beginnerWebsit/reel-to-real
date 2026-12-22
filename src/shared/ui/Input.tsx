import type { ComponentProps } from "react";

type IInputProps = ComponentProps<"input">;

const Input = ({ className = "", ...props }: IInputProps) => {
  return (
    <input
      className={`max-w-150 w-full p-3 shadow-sm bg-surface-subtle rounded-lg ${className}`}
      {...props}
    />  
  );
};

export default Input;
