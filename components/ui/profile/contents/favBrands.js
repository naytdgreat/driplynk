"use client";
import { useState } from "react";
import BrandItem from "../brandItem";
import { Toast, useToast } from "@/hooks/toast";

const FavBrands = () => {
  const retrievedBrands = [
    {
      id: 1,
      name: "Nike",
      logo: "/images/illustrations/nike-logo.png",
      preference: {
        arrivals: true,
        priceDrops: true,
        discountsAndPromo: false,
      },
    },
    {
      id: 2,
      name: "Adidas",
      logo: "/images/illustrations/adidas-logo.png",
      preference: {
        arrivals: false,
        priceDrops: false,
        discountsAndPromo: true,
      },
    },
    {
      id: 3,
      name: "Puma",
      logo: "/images/illustrations/puma-logo.png",
      preference: {
        arrivals: false,
        priceDrops: true,
        discountsAndPromo: false,
      },
    },
  ];
  const [brands, setBrands] = useState(retrievedBrands);

  const { toasts, addToast, removeToast } = useToast();
  const handleRemoval = (id) => {
    const brand = brands.find((brand) => brand.id === id);
    setBrands(brands.filter((brand) => brand.id !== id));
    addToast(`"${brand.name}" Brand removed from favourites`, {
      type: "error",
      heading: "Brand Removed",
    });
  };
  return (
    <>
      <h4 className="tab-header">Favourite Brands</h4>
      <div className="fav-brands">
        {brands.length > 0 ? (
          brands.map((brand) => (
            <BrandItem
              key={brand.id}
              brand={brand}
              onRemove={() => handleRemoval(brand.id)}
            />
          ))
        ) : (
          <p style={{ textAlign: "center" }}>No favourite brands added.</p>
        )}
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default FavBrands;
