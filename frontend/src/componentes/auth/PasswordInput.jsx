import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordInput({
  value,
  onChange,
  name = "password",
}) {
  const [show, setShow] = useState(false);

  return (
    <div className="password-wrapper">
      <input
        className="auth-input"
        type={show ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        placeholder="Password"
        required
      />

      <button
        type="button"
        className="password-toggle"
        onClick={() => setShow(!show)}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}