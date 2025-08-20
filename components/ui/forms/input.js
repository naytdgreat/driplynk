"use client";
import { useState } from "react";
import "../../../src/styles/styles.css";

// Accept all props, and use destructuring to easily access them,
// including the ones from `register` via `...rest`
const Input = ({
  type: initialType, // Rename 'type' prop to avoid conflict with useState's 'type'
  id,
  name,
  label,
  placeholder,
  inputThumbnail,
  hasShow,
  margin = "0 0 12px 0", // Default margin if not provided
  errors,
  width,
  disabled,
  // IMPORTANT: Capture all other props here.
  // This will include `onChange`, `onBlur`, `ref` from react-hook-form's `register`
  ...rest
}) => {
  // Use initialType for the initial state of the input type
  const [currentType, setCurrentType] = useState(initialType || "text");

  const toggleDisplayPassword = () => {
    if (!disabled) {
      setCurrentType((prevType) =>
        prevType === "password" ? "text" : "password"
      );
    }
  };

  return (
    <div style={{ margin: margin }} className={`form-group ${width}`}>
      <label htmlFor={id}>{label}</label>
      <div>
        {inputThumbnail && (
          <img
            src={inputThumbnail}
            alt="Input Thumbnail"
            className="input-thumbnail"
          />
        )}

        <input
          className={errors ? "input-error" : ""}
          type={currentType} // Use the state variable for type
          id={id} // Use the id prop
          name={name} // Use the name prop
          placeholder={placeholder}
          disabled={disabled}
          // IMPORTANT: Spread all other props onto the input element
          // This includes the `ref`, `onChange`, and `onBlur` from react-hook-form
          {...rest}
        />
        {hasShow && (
          // Use currentType to determine which eye icon to show
          <img
            src="/images/icons/eye.svg"
            alt="Toggle Password Visibility"
            className="show-input"
            onClick={toggleDisplayPassword}
            style={{ cursor: "pointer" }}
          />
        )}
      </div>
      {errors && (
        <div className="errors">
          <img src="/images/icons/information-fill.svg" />
          <span className="error-message">{errors.message}</span>
        </div>
      )}
    </div>
  );
};

export default Input;
