import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";

function PasswordField({
  id,
  label = "Password",
  name = "password",
  value,
  onChange,
  placeholder = "Enter your password",
  autoComplete = "current-password",
  required = true,
  minLength
}) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <label htmlFor={id}>{label}</label>
      <div className="input-wrapper password-wrapper">
        <Lock size={18} aria-hidden="true" />
        <input
          id={id}
          type={visible ? "text" : "password"}
          name={name}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          required={required}
          minLength={minLength}
        />
        <button
          className="password-toggle"
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible(!visible)}
        >
          {visible
            ? <EyeOff size={17} aria-hidden="true" />
            : <Eye size={17} aria-hidden="true" />}
        </button>
      </div>
    </>
  );
}

export default PasswordField;
