import { useEffect, useRef, useState } from "react";
import { SlOptionsVertical } from "react-icons/sl";

const AdminCard = ({ user, onDelete }) => {
  const handleDelete = () => {
    onDelete();
  };
  const [show, setShow] = useState(false);
  const toggleOptions = () => {
    setShow(!show);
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
    <div>
      <img
        src={user.avatar ? user.avatar : "/images/illustrations/avatar.png"}
      />
      <h3>{user.name}</h3>
      <h5>Sub Admin</h5>
      <hr />
      <span>{user.email}</span>
      <div>
        <SlOptionsVertical ref={buttonRef} onClick={() => toggleOptions()} />
        {show && (
          <div ref={dropdownRef}>
            {/* <span>Edit</span> */}
            <span onClick={() => handleDelete()} className="red">
              Delete Sub-Admin
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminCard;
