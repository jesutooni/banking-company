"use client";

import { useState } from "react";
import { InputProps } from "@/types";
import Icon from "./Icon";

const Input: React.FC<InputProps> = ({ placeholder, type = "text" }) => {
  const isPassword = type === "password";
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="border border-grey-15 px-5 rounded-full flex items-center">
      <input
        type={isPassword && showPassword ? "text" : type}
        className="bg-transparent w-full h-16 placeholder:text-grey-35 text-white-90"
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword((show) => !show)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          className={`shrink-0 transition-opacity ${
            showPassword ? "opacity-100" : "opacity-50 hover:opacity-80"
          }`}
        >
          <Icon name="eye" alt="" />
        </button>
      )}
    </div>
  );
};

export default Input;
