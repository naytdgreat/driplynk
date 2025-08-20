import api from "@/api/api";
import Backdrop from "../ui/common/backdrop";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaRegCircle } from "react-icons/fa6";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

// import required modules
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import { cleanAndFormat, formatToNumber } from "@/common/commonFunctions";

async function getProduct(slug) {
  try {
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" + `/product/show/${slug}`
    );

    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

const ProductInfo = ({ productId, onClose }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [product, setProduct] = useState(null);
  const [images, setImages] = useState([]);
  const [variants, setVariants] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [variantSizes, setVariantSizes] = useState([]);
  const [style, setStyle] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  const fetchProduct = async () => {
    setLoading(true); // Start loading
    try {
      const response = await getProduct(productId);
      console.log(response);
      if (response.statusCode === 200) {
        setProduct(response.data.product);
        const variants = response.data.product.product_variants;
        setVariants(variants);
        setVariantSizes(Object.values(variants[0].available_sizes));
        const allImages = variants.flatMap((variant) => [
          variant.images.main_image,
          ...variant.images.side_images,
        ]);
        setStyle(variants[0].style);
        setImages(allImages);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false); // Always stop loading
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [productId]);
  console.log(product);
  console.log(images);

  const handleClose = () => {
    onClose();
  };

  const selectVariant = (variantId) => {
    const variant = variants.find(
      (variant) => variant.variant_id === variantId
    );
    setSelectedVariant(variant);
    setVariantSizes(Object.values(variant.available_sizes));
  };

  const [sampleSizes, setSampleSizes] = useState([
    { label: "3XS", chest: "32" },
    { label: "2XS", chest: "34" },
    { label: "XS", chest: "36" },
    { label: "S", chest: "38" },
    { label: "M", chest: "40" },
    { label: "L", chest: "42" },
    { label: "XL", chest: "44" },
    { label: "2XL", chest: "46-48" },
    { label: "3XL", chest: "48-50" },
    { label: "4XL", chest: "50-52" },
  ]);

  return (
    <div className={`desc-div show`}>
      <Backdrop />
      <div className="modal-container">
        <div className="modal large">
          <header>
            <h3>Item Description</h3>
            <img
              onClick={handleClose}
              className="close"
              src="/images/icons/close.svg"
            />
          </header>
          <div className="content-wrapper">
            {loading && <div>Loading...</div>}
            {product && (
              <div className="body">
                <div className="prodet">
                  <div className="description">{product.description}</div>
                  <h4>Product Details</h4>
                  <div className="details">{product.product_details}</div>
                </div>
                <div className="detailed">
                  <div>
                    {images.length > 0 ? (
                      <>
                        <Swiper
                          style={{
                            "--swiper-navigation-color": "#fff",
                            "--swiper-pagination-color": "#fff",
                          }}
                          spaceBetween={10}
                          navigation={true}
                          thumbs={{ swiper: thumbsSwiper }}
                          modules={[FreeMode, Navigation, Thumbs]}
                          className="mySwiper2"
                        >
                          {images.map((image, index) => {
                            return (
                              <SwiperSlide key={index}>
                                <img src={image} alt="jade" />
                              </SwiperSlide>
                            );
                          })}
                        </Swiper>
                        <Swiper
                          onSwiper={setThumbsSwiper}
                          spaceBetween={10}
                          slidesPerView={4}
                          freeMode={true}
                          watchSlidesProgress={true}
                          modules={[FreeMode, Navigation, Thumbs]}
                          className="mySwiper"
                        >
                          {images.map((image, index) => {
                            return (
                              <SwiperSlide key={index}>
                                <img src={image} alt="jade" />
                              </SwiperSlide>
                            );
                          })}
                        </Swiper>
                      </>
                    ) : (
                      "No Product Image"
                    )}
                  </div>
                  <div>
                    <h3>{cleanAndFormat(product.name)}</h3>
                    <span className="price">
                      $
                      {formatToNumber(
                        product.price - (product.price * product.discount) / 100
                      )}
                    </span>
                    <span className="old-price">
                      ${formatToNumber(product.price)}
                    </span>
                    <div style={{ marginTop: "15px" }} className="variants">
                      <h5>Colors</h5>
                      <span>
                        {selectedVariant
                          ? selectedVariant.color
                          : variants[0].color}
                      </span>
                      <div>
                        {variants.length > 0
                          ? variants.map((variant) => {
                              return (
                                <div key={variant.variant_id}>
                                  <img
                                    onClick={() =>
                                      selectVariant(variant.variant_id)
                                    }
                                    alt="variant"
                                    src={variant.images.main_image}
                                  />
                                </div>
                              );
                            })
                          : null}
                      </div>
                    </div>
                    <div className="sizes">
                      <div className="sec-header">
                        <div>
                          <strong>Available Sizes</strong>
                        </div>
                        {/* <div>
                          <span>View sample</span>
                        </div> */}
                      </div>
                      <div className="object-sizes">
                        {sampleSizes.map((size) => {
                          const available = variantSizes.includes(size.label)
                            ? true
                            : false;
                          return (
                            <span
                              key={size.label}
                              className={`${available ? "available" : ""}`}
                            >
                              {size.label}
                            </span>
                          );
                        })}
                        {/* <span className="active">S</span>
                        <span className="">M</span>
                        <span className="">L</span>
                        <span className="">XL</span> */}
                      </div>
                    </div>
                    <div className="more-details">
                      <h4>Details</h4>
                      <ul>
                        <li>Style: {cleanAndFormat(style)}</li>
                        <li>
                          Stock Level: {product.available_stocks}/
                          {product.total_stock}
                        </li>
                      </ul>
                    </div>
                    <div className="more-details">
                      <h4>Status</h4>
                      <div>
                        <FaRegCircle /> {cleanAndFormat(product.status)}
                      </div>
                    </div>
                    <div
                      style={{
                        backgroundColor: "rgba(255, 235, 236, 1)",
                        color: "rgba(251, 55, 72, 1)",
                      }}
                      className="review-note"
                    >
                      <strong>Note to Seller</strong>
                      <p>
                        Product is too similar to already existing brand
                        product, this is an illegal copy of another product
                      </p>
                      <div>
                        <span>Rewrite Note</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
