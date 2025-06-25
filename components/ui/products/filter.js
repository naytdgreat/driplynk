"use client";
import { useState } from "react";

const Filter = (props) => {
  const [open, setOpen] = useState(false);
  const filterToggle = () => {
    setOpen(open === true ? false : true);
  };
  return (
    <div className="filter">
      <div onClick={filterToggle} className="header">
        <span>{props.name}</span>
        <img src="/images/icons/arrow-right.svg" alt="filter" />
      </div>
      {open && (
        <div className="items">
          <div>
            <input type="checkbox" />
            <span>Shirts (123)</span>
          </div>
          <div>
            <input type="checkbox" />
            <span>Shirts (123)</span>
          </div>
          <div>
            <input type="checkbox" />
            <span>Shirts (123)</span>
          </div>
          <div>
            <input type="checkbox" />
            <span>Shirts (123)</span>
          </div>
          <div>
            <input type="checkbox" />
            <span>Shirts (123)</span>
          </div>
          <div>
            <input type="checkbox" />
            <span>Shirts (123)</span>
          </div>
          <div>
            <input type="checkbox" />
            <span>Shirts (123)</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Filter;
