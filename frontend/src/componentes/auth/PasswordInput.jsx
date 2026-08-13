import { useState } from "react";
import { Eye, EyeOff, Check, X } from "lucide-react";

export default function PasswordInput({
  value,
  onChange,
  name = "password",
  showRequirements = false,
}) {
  const [show, setShow] = useState(false);

  const password = value || "";

  const requirements = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
  };

  const isValid =
    requirements.length &&
    requirements.uppercase &&
    requirements.lowercase &&
    requirements.number;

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
        {show ? (
          <EyeOff size={18} />
        ) : (
          <Eye size={18} />
        )}
      </button>

      {showRequirements && password.length > 0 && (
        <div className="password-requirements">

          <PasswordRequirement
            valid={requirements.length}
            text="At least 8 characters"
          />

          <PasswordRequirement
            valid={requirements.uppercase}
            text="One uppercase letter"
          />

          <PasswordRequirement
            valid={requirements.lowercase}
            text="One lowercase letter"
          />

          <PasswordRequirement
            valid={requirements.number}
            text="One number"
          />

        </div>
      )}

    </div>
  );
}

function PasswordRequirement({ valid, text }) {
  return (
    <div
      className={`password-requirement ${
        valid ? "valid" : "invalid"
      }`}
    >
      {valid ? (
        <Check size={14} />
      ) : (
        <X size={14} />
      )}

      <span>{text}</span>
    </div>
  );
}