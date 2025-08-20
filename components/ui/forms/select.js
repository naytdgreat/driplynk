import { useState, useRef, useEffect } from "react";
import { GoCheck } from "react-icons/go";
import { IoChevronDown } from "react-icons/io5";

const CustomSelect = ({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  searchable = false,
  clearable = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const selectRef = useRef(null);
  const optionsRef = useRef([]);

  const filteredOptions = searchable
    ? options.filter((option) =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  useEffect(() => {
    if (isOpen && searchable) {
      setSearchTerm("");
      setHighlightedIndex(-1);
    }
  }, [isOpen, searchable]);

  // Improved click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if the click is outside the select component
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    // Only add the event listener when the dropdown is open
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) {
        if (e.key === "Enter" || e.key === " ") {
          setIsOpen(true);
          e.preventDefault();
        }
        return;
      }

      switch (e.key) {
        case "Escape":
          setIsOpen(false);
          break;
        case "ArrowDown":
          setHighlightedIndex((prev) =>
            Math.min(prev + 1, filteredOptions.length - 1)
          );
          e.preventDefault();
          break;
        case "ArrowUp":
          setHighlightedIndex((prev) => Math.max(prev - 1, 0));
          e.preventDefault();
          break;
        case "Enter":
          if (highlightedIndex >= 0) {
            handleOptionClick(filteredOptions[highlightedIndex].value);
          }
          e.preventDefault();
          break;
        default:
          break;
      }
    };

    const element = selectRef.current;
    element.addEventListener("keydown", handleKeyDown);
    return () => {
      element.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, highlightedIndex, filteredOptions]);

  const handleOptionClick = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onChange(null);
  };

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div
      className="custom-select"
      ref={selectRef}
      tabIndex="0"
      role="combobox"
      aria-expanded={isOpen}
      aria-haspopup="listbox"
    >
      <div
        className="select-header"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={selectedOption ? selectedOption.label : placeholder}
      >
        <span className="selected-value">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <div className="header-icons">
          {clearable && value && (
            <span
              className="clear-icon"
              onClick={handleClear}
              aria-label="Clear selection"
            >
              ×
            </span>
          )}
          {/* Show dropdown icon only when no selection is made */}
          {!value && (
            <span className={`dropdown-icon ${isOpen ? "open" : ""}`}>
              <IoChevronDown />
            </span>
          )}
        </div>
      </div>

      {isOpen && (
        <div className="options-container" role="listbox">
          {searchable && (
            <div className="search-box">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                autoFocus
              />
            </div>
          )}
          {filteredOptions.map((option, index) => (
            <div
              key={option.value}
              ref={(el) => (optionsRef.current[index] = el)}
              className={`option ${value === option.value ? "selected" : ""} ${
                highlightedIndex === index ? "highlighted" : ""
              }`}
              onClick={() => handleOptionClick(option.value)}
              role="option"
              aria-selected={value === option.value}
              onMouseEnter={() => setHighlightedIndex(index)}
              style={{
                color: option.color || "inherit",
              }}
            >
              {option.label}
              {value === option.value ? <GoCheck className="check-icon" /> : ""}
            </div>
          ))}
          {filteredOptions.length === 0 && (
            <div className="no-options">No options found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
