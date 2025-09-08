import { useEffect, useRef, useState } from "react";
import { SlOptionsVertical } from "react-icons/sl";

const TableOptions = () => {
  const [actionOpen, setActionOpen] = useState(false);
  const toggleActions = () => {
    setActionOpen(!actionOpen);
  };
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setActionOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="table-actions">
      <span ref={buttonRef} onClick={() => toggleActions()}>
        <SlOptionsVertical />
      </span>
      {actionOpen && (
        <div ref={dropdownRef}>
          <span>Open</span>
          <span>Select</span>
          <span>Flag Product</span>
        </div>
      )}
    </div>
  );
};

export default TableOptions;
