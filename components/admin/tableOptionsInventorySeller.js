import { useEffect, useRef, useState } from "react";
import { SlOptionsVertical } from "react-icons/sl";

const TableOptionsInventorySeller = ({
  checked,
  onOpen,
  onSelect,
  onDelete,
  onEdit,
}) => {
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

  const handleOpen = () => {
    onOpen();
  };

  const handleSelect = () => {
    onSelect();
  };

  const handleDelete = () => {
    onDelete();
  };
  const handleEdit = () => {
    onEdit();
  };

  return (
    <div className="table-actions">
      <span ref={buttonRef} onClick={() => toggleActions()}>
        <SlOptionsVertical />
      </span>
      {actionOpen && (
        <div ref={dropdownRef}>
          <span onClick={() => handleEdit()}>Edit</span>
          <span onClick={() => handleOpen()}>Open</span>
          <span onClick={() => handleSelect()}>{`${
            checked ? "Deselect" : "Select"
          }`}</span>
          {checked && (
            <span onClick={() => handleDelete()} className="red">
              Delete Product
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default TableOptionsInventorySeller;
