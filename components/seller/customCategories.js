import api from "@/api/api";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useCountries from "@/hooks/useCountries";
import { Toast, useToast } from "@/hooks/toast";
import Backdrop from "../ui/common/backdrop";
import InputTwo from "../ui/forms/inputTwo";
import CheckboxWithLabel from "../ui/forms/checkboxWithLabel";
import { RiCheckboxCircleFill } from "react-icons/ri";
import "../../src/styles/login.css";
import { set } from "date-fns";
import Loader from "../ui/loader";

async function getCategories() {
  try {
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" + `/api/subcategories`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
}

function mapSubcategoriesToCategories(selectedSubcategoryIds, categoriesData) {
  const result = [];

  // Create a mapping of subcategory ID to category ID for quick lookup
  const subcategoryToCategoryMap = {};

  // Build the mapping
  categoriesData.forEach((category) => {
    category.subcategories.forEach((subcategory) => {
      subcategoryToCategoryMap[subcategory.id] = category.id;
    });
  });

  // Convert selected subcategory IDs to the desired format
  selectedSubcategoryIds.forEach((subcategoryId) => {
    const categoryId = subcategoryToCategoryMap[subcategoryId];
    if (categoryId) {
      result.push({
        category_id: categoryId,
        subcategory_id: subcategoryId,
      });
    }
  });

  return result;
}

const CustomCategorySelect = ({ onClose, categories }) => {
  const { toasts, addToast, removeToast } = useToast();
  const {
    register,
    watch,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const toggleSideFilter = () => {
    onClose();
  };

  const handleSubmit = async () => {
    try {
      const addressData = {
        address_name: getValues("address_name"),
        country: getValues("country"),
        state: getValues("state"),
        street: getValues("street"),
        zip_code: getValues("zip_code"),
        default: getValues("default") || false,
      };

      const response = await addAddress(addressData);

      if (response.data.statusCode === 200) {
        addToast("New address added successfully", { type: "success" });
        setTimeout(() => {
          toggleSideFilter();
        }, 1000);
      } else {
        addToast("Unable to add address", {
          type: "error",
          heading: "Failed",
        });
      }
    } catch (error) {
      addToast(error.message || "Failed to add address", {
        type: "error",
        heading: "Error",
      });
    }
  };

  const removePhoto = () => {
    setPreviewUrl(null);
    setSelectedFile(null);
  };
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [selectedIds, setSelectedIds] = useState([]);
  const handleSelect = (id) => {
    //if id does not exist add
    if (selectedIds.includes(id) === false) {
      setSelectedIds((prevIds) => [...prevIds, id]);
    } else {
      // Remove a specific ID from the array
      setSelectedIds((prev) => prev.filter((itemId) => itemId !== id));
    }
    //if id exist, remove from the list
  };

  const selectCategory = (id) => {
    setActiveCategory(categories.find((category) => category.id === id));
  };

  const handleSave = () => {
    //return selected
    const result = mapSubcategoriesToCategories(selectedIds, categories);
    onClose(result);
  };

  return (
    <>
      <div className={`side-filter show`}>
        <Backdrop />
        <div className="filter-container">
          <header>
            <div>
              <h3>Custom</h3>
            </div>
            <img
              onClick={toggleSideFilter}
              src="/images/icons/close.svg"
              alt="close"
            />
          </header>
          <div className="categories">
            {loading ? (
              <Loader />
            ) : categories.length > 0 ? (
              categories.map((category) => {
                return (
                  <button
                    onClick={() => selectCategory(category.id)}
                    key={category.id}
                    className={`${
                      category.id === activeCategory.id ? "active" : ""
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })
            ) : (
              <div>No Categoies to display</div>
            )}
          </div>
          <div className="body">
            <div className="subcategories-select">
              {activeCategory.subcategories.length &&
                activeCategory.subcategories.map((subcategory) => {
                  return (
                    <div
                      key={subcategory.id}
                      onClick={() => handleSelect(subcategory.id)}
                    >
                      <span>{subcategory.name}</span>
                      {selectedIds.includes(subcategory.id) && (
                        <RiCheckboxCircleFill />
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
          <div className="buttons more">
            <button onClick={() => setSelectedIds([])}>Clear Changes</button>
            <button onClick={handleSave}>Save Changes</button>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default CustomCategorySelect;
