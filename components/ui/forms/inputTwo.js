"use client";
import { useState } from "react";
import "../../../src/styles/styles.css";

// Accept all props, and use destructuring to easily access them,
// including the ones from `register` via `...rest`
const InputTwo = ({
  type: initialType, // Rename 'type' prop to avoid conflict with useState's 'type'
  id,
  name,
  label,
  placeholder,
  errors,
  width,
  // IMPORTANT: Capture all other props here.
  // This will include `onChange`, `onBlur`, `ref` from react-hook-form's `register`
  ...rest
}) => {
  // Use initialType for the initial state of the input type
  const [currentType, setCurrentType] = useState(initialType || "text");

  const toggleDisplayPassword = () => {
    setCurrentType((prevType) =>
      prevType === "password" ? "text" : "password"
    );
  };

  return (
    <div className={`form-group ${width}`}>
      <label htmlFor={id}>{label}</label>
      <div>
        <input
          style={{ padding: "0px 15px" }}
          className={`input-two ${errors ? "input-error" : ""}`}
          type={currentType} // Use the state variable for type
          id={id} // Use the id prop
          name={name} // Use the name prop
          placeholder={placeholder}
          // IMPORTANT: Spread all other props onto the input element
          // This includes the `ref`, `onChange`, and `onBlur` from react-hook-form
          {...rest}
        />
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

export default InputTwo;
