"use client";
import { use, useState } from "react";
import "../../../public/styles/styles.css";

const Input = (props) => {
  const [type, setType] = useState(props.type || "text");

  const toggleDisplayPassword = () => {
    if (type === "password") {
      setType("text"); // Toggle to text (visible password)
    } else {
      setType("password"); // Toggle back to password (hidden)
    }
  };

  return (
    <div className={`form-group ${props.width}`}>
      <label htmlFor="input">{props.label}</label>
      <div>
        <input
          type={type}
          name={props.name}
          value={props.value}
          placeholder={props.placeholder}
        />
        <img
          src={props.inputThumbnail}
          alt="Input Thumbnail"
          className="input-thumbnail"
        />
        {props.hasShow && (
          <img
            src="images/icons/eye.svg"
            alt="Toggle Password Visibility"
            className="show-input"
            onClick={toggleDisplayPassword}
            style={{ cursor: "pointer" }} // Add pointer cursor for better UX
          />
        )}
      </div>
      <span>{props.response}</span>
    </div>
  );
};

export default Input;
