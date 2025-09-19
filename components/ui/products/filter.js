"use client";
import { useEffect, useState } from "react";
import Loader from "../loader";

async function getCategories() {
  try {
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" + `/api/categories`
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

const Filter = ({ name, onSelect }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await getCategories(); // Removed the undefined params parameter
      setCategories(data?.data?.categories || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const [open, setOpen] = useState(false);
  const filterToggle = () => {
    setOpen(open === true ? false : true);
  };

  const handleFilterSelection = (data) => {
    onSelect(data);
  };

  return (
    <div className="filter">
      <div onClick={filterToggle} className="header">
        <span>{name}</span>
        <img src="/images/icons/arrow-right.svg" alt="filter" />
      </div>
      {open && name === "Category" && (
        <div className="items">
          {loading ? (
            <Loader />
          ) : error ? (
            <div>Error: {error}</div>
          ) : categories.length > 0 ? (
            categories.map((category) => (
              <div key={category.id || category._id || category.name}>
                <input
                  onChange={() =>
                    handleFilterSelection({
                      type: "category",
                      category_id: category.id,
                    })
                  }
                  name="category"
                  value={category.id}
                  type="radio"
                />
                <span>{category.name}</span>
              </div>
            ))
          ) : (
            <div>No categories found</div>
          )}
        </div>
      )}
      {open && name === "Gender" && (
        <div className="items">
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "gender",
                  gender: "male",
                })
              }
              name="gender"
              value="male"
              type="radio"
            />
            <span>Male</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "gender",
                  gender: "female",
                })
              }
              name="gender"
              value="female"
              type="radio"
            />
            <span>Female</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "gender",
                  gender: "kids",
                })
              }
              name="gender"
              value="kids"
              type="radio"
            />
            <span>Kids</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "gender",
                  gender: "unisex",
                })
              }
              name="gender"
              value="unisex"
              type="radio"
            />
            <span>Unisex</span>
          </div>
        </div>
      )}
      {open && name === "Price" && (
        <div className="items">
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "price",
                  min_price: 0,
                  max_price: 99,
                })
              }
              name="price"
              value="0-99"
              type="radio"
            />
            <span>$0 - $99</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "price",
                  min_price: 100,
                  max_price: 299,
                })
              }
              name="price"
              value="100-299"
              type="radio"
            />
            <span>$100 - $299</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "price",
                  min_price: 300,
                  max_price: 499,
                })
              }
              name="price"
              value="300-499"
              type="radio"
            />
            <span>$300 - 499$</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "price",
                  min_price: 500,
                  max_price: 999,
                })
              }
              name="price"
              value="500-999"
              type="radio"
            />
            <span>$500 - $999</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "price",
                  min_price: 1000,
                  max_price: null,
                })
              }
              name="price"
              value="1000"
              type="radio"
            />
            <span>$1000 & Above</span>
          </div>
        </div>
      )}
      {open && name === "Date Range" && (
        <div className="items">
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "date_range",
                  date_range: "last_7_days",
                })
              }
              name="date_range"
              value="last_7_days"
              type="radio"
            />
            <span>Last 7 Days</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "date_range",
                  date_range: "last_30_days",
                })
              }
              name="date_range"
              value="last_30_days"
              type="radio"
            />
            <span>Last 30 days</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "date_range",
                  date_range: "last_3_months",
                })
              }
              name="date_range"
              value="last_3_months"
              type="radio"
            />
            <span>Last 3 Months</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "date_range",
                  date_range: "last_12_months",
                })
              }
              name="date_range"
              value="last_12_months"
              type="radio"
            />
            <span>Last 12 Months</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "date_range",
                  date_range: "last_2_years",
                })
              }
              name="date_range"
              value="last_2_years"
              type="radio"
            />
            <span>Last 2 years</span>
          </div>
        </div>
      )}
      {open && name === "Availability" && (
        <div className="items">
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "available",
                  available: "just_in",
                })
              }
              name="available"
              value="just_in"
              type="radio"
            />
            <span>Just In</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "available",
                  available: "restocked",
                })
              }
              name="available"
              value="restocked"
              type="radio"
            />
            <span>Restocked</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "available",
                  available: "limited_stock",
                })
              }
              name="available"
              value="limited_stock"
              type="radio"
            />
            <span>Limited Stock</span>
          </div>
          <div>
            <input
              onChange={() =>
                handleFilterSelection({
                  type: "available",
                  available: "out_of_stock",
                })
              }
              name="available"
              value="out_of_stock"
              type="radio"
            />
            <span>Out of Stock</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Filter;
