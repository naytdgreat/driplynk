"use client";
import { useForm } from "react-hook-form";
import SubmitButton from "../../../components/ui/forms/submitButton";
import "../../../src/styles/styles.css";
import "../../../src/styles/login.css";
import FormsHeader from "../../../components/ui/forms/formsHeader";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Toast, useToast } from "@/hooks/toast";
import ThreeDAvatar from "../../../components/ui/profile/contents/threeDAvatar";

const FittingDataPage = () => {
  const { toasts, addToast, removeToast } = useToast();
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [gender, setGender] = useState("male");
  const [sampleClosed, setSampleClosed] = useState(true);
  const [clotheSize, setClotheSize] = useState(null);
  const [shoeSize, setShoeSize] = useState(0);

  const updateShoeCount = (type) => {
    if (type === "inc") {
      setShoeSize(shoeSize + 1);
    } else {
      if (shoeSize > 0) {
        setShoeSize(shoeSize - 1);
      }
    }
  };

  const selectClotheSize = (selection) => {
    setClotheSize(selection);
  };

  const handleGender = (selectedGender) => {
    setGender(selectedGender);
  };

  const removePhoto = () => {
    setPreviewUrl(null);
    setSelectedFile(null);
  };

  const toggleClose = () => {
    setSampleClosed(sampleClosed === true ? false : true);
    console.log(sampleClosed);
  };

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      if (selectedFile) {
        formData.append("file", selectedFile);
      }
      formData.append("shoe_size", shoeSize);
      formData.append("clotheSize", clotheSize);
      formData.append("gender", gender);
      console.log(formData);
      //data.timezone = "UTC";

      const response = await fetch(
        "https://driplynkapi.coderigi.co/v1/auth/register",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) throw new Error("Submission failed");

      const result = await response.json();
      console.log("Success:", result);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const onFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Check file type
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      addToast("Only JPG, PNG, and PDF files are allowed", {
        type: "error",
        heading: "File type not allowed",
      });
      return;
    }

    // Check file size (40MB in bytes)
    const maxSize = 40 * 1024 * 1024; // 40MB
    if (file.size > maxSize) {
      addToast("File size exceeds 40MB limit", {
        type: "error",
        heading: "File Too Big",
      });
      return;
    }

    // For images, check resolution
    if (file.type.includes("image")) {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        //URL.revokeObjectURL(objectUrl);

        if (img.width > 800 || img.height > 400) {
          addToast(
            `Image resolution (${img.width}x${img.height}) exceeds maximum allowed (800x400)`,
            {
              type: "error",
              heading: "Maximum Resolution Exceeded",
            }
          );
          return;
        } else {
          //URL.revokeObjectURL(objectUrl);
          // All checks passed - add to FormData
          //const formData = new FormData()

          setSelectedFile(file);
          setPreviewUrl(objectUrl);
          // Here you would typically send the formData to your server
          console.log("File added to FormData:", file.name);
          // Example: axios.post('/upload', formData);
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        addToast("Error loading image to check dimensions", {
          type: "error",
          heading: "Loading Error",
        });
      };

      img.src = objectUrl;
      //setPreviewUrl(objectUrl);
    } else {
      // For PDFs (no resolution check needed)
      //const formData = new FormData();
      //formData.append("file", file);
      setSelectedFile(file);
      console.log("PDF added to FormData:", file.name);
      // Example: axios.post('/upload', formData);
    }
  };

  return (
    <div className="log-sign-page">
      <div className="content">
        <div className="header">
          <img
            src="/images/icons/driplynk-logo.svg"
            alt="Logo"
            className="logo"
            height={45}
          />
          <div className="header-text">
            Want to do this later?
            <button onClick={() => router.push("/")}>Skip</button>
          </div>
        </div>
        <div className="forms-container">
          <div>
            <FormsHeader
              iconUrl="/images/icons/user-add.svg"
              heading="Fitting Data"
              subheading="We help you create your virtual model"
            />

            <ThreeDAvatar />

            {/* <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
              <div className="button-options">
                <button
                  onClick={() => handleGender("male")}
                  type="button"
                  className={gender === "male" ? "active" : ""}
                >
                  Male
                </button>
                <button
                  onClick={() => handleGender("female")}
                  type="button"
                  className={gender === "female" ? "active" : ""}
                >
                  Female
                </button>
              </div>
              <div className="sec-header">
                <div>
                  <strong>Sample Image</strong>
                </div>
                <div>
                  <span onClick={toggleClose}>View sample</span>
                </div>
              </div>
              {previewUrl ? (
                <div className="img-holder">
                  <img src={previewUrl} alt="photo" />
                  <span onClick={removePhoto}>
                    <img src="/images/icons/close.svg" />
                  </span>
                </div>
              ) : (
                <div className="img-insert">
                  <label htmlFor="photo">
                    <img src="/images/illustrations/img-placeholder.png" />
                    <div className="guide">
                      Drop your files here, or <span>browse</span>
                    </div>
                    <span>JPG, PNG, PDF (Max 800x400px - 40mb)</span>
                  </label>
                  <input
                    onChange={onFileSelect}
                    id="photo"
                    name="photo"
                    type="file"
                  />
                </div>
              )}
              <div className="sec-header">
                <div>
                  <strong>Clothe Size</strong>
                </div>
                <div>
                  <span>View sample</span>
                </div>
              </div>
              <div className="object-sizes">
                <span
                  className={clotheSize === "3XS" ? "active" : ""}
                  onClick={() => selectClotheSize("3XS")}
                >
                  3XS
                </span>
                <span
                  className={clotheSize === "2XS" ? "active" : ""}
                  onClick={() => selectClotheSize("2XS")}
                >
                  2XS
                </span>
                <span
                  className={clotheSize === "XS" ? "active" : ""}
                  onClick={() => selectClotheSize("XS")}
                >
                  XS
                </span>
                <span
                  className={clotheSize === "S" ? "active" : ""}
                  onClick={() => selectClotheSize("S")}
                >
                  S
                </span>
                <span
                  className={clotheSize === "M" ? "active" : ""}
                  onClick={() => selectClotheSize("M")}
                >
                  M
                </span>
                <span
                  className={clotheSize === "L" ? "active" : ""}
                  onClick={() => selectClotheSize("L")}
                >
                  L
                </span>
                <span
                  className={clotheSize === "XL" ? "active" : ""}
                  onClick={() => selectClotheSize("XL")}
                >
                  XL
                </span>
                <span
                  className={clotheSize === "2" ? "active" : ""}
                  onClick={() => selectClotheSize("2")}
                >
                  2
                </span>
                <span
                  className={clotheSize === "3XL" ? "active" : ""}
                  onClick={() => selectClotheSize("3XL")}
                >
                  3XL
                </span>
                <span
                  className={clotheSize === "4XL" ? "active" : ""}
                  onClick={() => selectClotheSize("4XL")}
                >
                  4XL
                </span>
              </div>
              <div className="sec-header">
                <div>
                  <strong>Shoe Size </strong>
                  <span>(In)</span>
                </div>
                <div>
                  <span>View sample</span>
                </div>
              </div>
              <div className="inc-dec">
                <span onClick={() => updateShoeCount("dec")}>
                  <img src="/images/icons/minus.svg" />
                </span>
                <span>{shoeSize}</span>
                <span onClick={() => updateShoeCount("inc")}>
                  <img src="/images/icons/add.svg" />
                </span>
              </div>

              <SubmitButton
                type="submit"
                text="Save"
                disabled={
                  Object.keys(errors).length > 0 ||
                  !previewUrl ||
                  shoeSize === 0 ||
                  !clotheSize
                }
              />
            </form> */}
          </div>
        </div>

        <div className="footer">
          <p>© 2025 DripLynk</p>
          <div>
            <img
              src="/images/icons/globe.svg"
              alt="globe"
              className="social-icon"
            />
            <span>ENG</span>
            <img
              src="/images/icons/arrow-down.svg"
              alt="arrow down"
              className="social-icon"
            />
          </div>
        </div>
      </div>
      <div className="illustration">
        <div className="overlay"></div>
        <div className="content">
          <img
            src="/images/icons/driplynk-logo-white.svg"
            alt="Signup Illustration"
          />
          <p>Shop from your favourite brands all in one place</p>
          <div className="progress">
            <span></span>
            <span className="active"></span>
          </div>
        </div>
      </div>
      {!sampleClosed && (
        <div className="backdrop">
          <div className="modal-container">
            <div className="sample-frame">
              <div className="header">
                <h5>Front View</h5>
                <span>Use photo with this orientation</span>
              </div>
              <div className="photo-section">
                <img
                  src="/images/illustrations/sample-photo.png"
                  alt="sample-photo"
                />
              </div>
              <span onClick={toggleClose}>
                <img src="/images/icons/close.svg" />
              </span>
            </div>
          </div>
        </div>
      )}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default FittingDataPage;
