"use client";
import { useState } from "react";
import "../../../src/styles/styles.css";

// Accept all props, and use destructuring to easily access them,
// including the ones from `register` via `...rest`
const Textarea = ({
  type: initialType, // Rename 'type' prop to avoid conflict with useState's 'type'
  id,
  name,
  label,
  placeholder,
  errors,
  width,
  height = "60px",
  // IMPORTANT: Capture all other props here.
  // This will include `onChange`, `onBlur`, `ref` from react-hook-form's `register`
  ...rest
}) => {
  return (
    <div className={`form-group ${width}`}>
      <label htmlFor={id}>{label}</label>
      <div>
        <textarea
          style={{ height: height }}
          className={`input-textarea ${errors ? "input-error" : ""}`}
          id={id} // Use the id prop
          name={name} // Use the name prop
          placeholder={placeholder}
          // IMPORTANT: Spread all other props onto the input element
          // This includes the `ref`, `onChange`, and `onBlur` from react-hook-form
          {...rest}
        ></textarea>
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

export default Textarea;
