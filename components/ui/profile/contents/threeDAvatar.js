"use client";
import "../../../../src/styles/styles.css";
import "../../../../src/styles/login.css";
import { useForm } from "react-hook-form";
import SubmitButton from "../../forms/submitButton";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Toast, useToast } from "@/hooks/toast";
import api from "@/api/api";

const ThreeDAvatar = () => {
  const pathname = usePathname(); // e.g., "/products"
  const { toasts, addToast, removeToast } = useToast();
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [gender, setGender] = useState("male");
  const [sampleClosed, setSampleClosed] = useState(true);
  const [clotheSize, setClotheSize] = useState(null);
  const [shoeSize, setShoeSize] = useState(0);
  const [pantSize, setPantSize] = useState(null);
  const [dressSize, setDressSize] = useState(null);
  const [bodyType, setbodyType] = useState(null);
  const [loading, setLoading] = useState(false);

  const selectBodyType = (selection) => {
    setbodyType(selection);
  };

  const updateShoeCount = (type) => {
    if (type === "inc") {
      setShoeSize(shoeSize + 1);
    } else {
      if (shoeSize > 0) {
        setShoeSize(shoeSize - 1);
      }
    }
  };

  const selectDressSize = (selection) => {
    setDressSize(selection);
  };

  const selectClotheSize = (selection) => {
    setClotheSize(selection);
  };

  const selectPantSize = (selection) => {
    setPantSize(selection);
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

  const onSubmit = async (formData) => {
    // Renamed parameter to avoid shadowing
    try {
      const formDataToSend = new FormData(); // Create FormData object

      // Append the file if it exists
      if (selectedFile) {
        formDataToSend.append("body_data[vto_image]", selectedFile);
      }
      //Append other data as JSON string
      formDataToSend.append("body_data[gender]", gender);
      formDataToSend.append("body_data[shoe_size]", shoeSize);
      formDataToSend.append("body_data[shirt_size]", clotheSize);
      formDataToSend.append("body_data[pant_size]", pantSize);
      formDataToSend.append("body_data[dress_size]", dressSize);
      formDataToSend.append("body_data[body_type]", bodyType);

      const response = await updateData(formDataToSend); // Properly await the response
      console.log(response);

      // Show success message
      addToast("Profile updated successfully", {
        type: "success",
        heading: "Success",
      });
    } catch (error) {
      console.error("Error:", error);
      addToast("Failed to update profile", {
        type: "error",
        heading: "Error",
      });
    }
  };

  // Also update your updateData function to handle FormData:
  const updateData = async (formData) => {
    try {
      setLoading(true);
      const response = await api.post(`/user/profile`, formData, {
        headers: {
          "Content-Type": "multipart/form-data", // Important for file uploads
        },
      });
      setLoading(false);
      return response.data;
    } catch (error) {
      setLoading(false);
      throw error; // Throw error to be caught in onSubmit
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
    <>
      <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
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
            <strong>Pants</strong>
          </div>
          <div>
            <span>View sample</span>
          </div>
        </div>
        <div className="object-sizes">
          <span
            className={pantSize === `26` ? "active" : ""}
            onClick={() => selectPantSize(`26`)}
          >
            26"
          </span>
          <span
            className={pantSize === `27` ? "active" : ""}
            onClick={() => selectPantSize(`27`)}
          >
            27"
          </span>
          <span
            className={pantSize === `28` ? "active" : ""}
            onClick={() => selectPantSize(`28`)}
          >
            28"
          </span>
          <span
            className={pantSize === `29` ? "active" : ""}
            onClick={() => selectPantSize(`29`)}
          >
            29"
          </span>
          <span
            className={pantSize === `30` ? "active" : ""}
            onClick={() => selectPantSize(`30`)}
          >
            30"
          </span>
          <span
            className={pantSize === `31` ? "active" : ""}
            onClick={() => selectPantSize(`31`)}
          >
            31"
          </span>
          <span
            className={pantSize === `32` ? "active" : ""}
            onClick={() => selectPantSize(`32`)}
          >
            32"
          </span>
          <span
            className={pantSize === `33` ? "active" : ""}
            onClick={() => selectPantSize(`33`)}
          >
            33"
          </span>
          <span
            className={pantSize === `34` ? "active" : ""}
            onClick={() => selectPantSize(`34`)}
          >
            34"
          </span>
          <span
            className={pantSize === `35` ? "active" : ""}
            onClick={() => selectPantSize(`35`)}
          >
            35"
          </span>
          <span
            className={pantSize === `36` ? "active" : ""}
            onClick={() => selectPantSize(`36`)}
          >
            36"
          </span>
          <span
            className={pantSize === `37` ? "active" : ""}
            onClick={() => selectPantSize(`37`)}
          >
            37"
          </span>
          <span
            className={pantSize === `38` ? "active" : ""}
            onClick={() => selectPantSize(`38`)}
          >
            38"
          </span>
          <span
            className={pantSize === `39` ? "active" : ""}
            onClick={() => selectPantSize(`39`)}
          >
            39"
          </span>
          <span
            className={pantSize === `40` ? "active" : ""}
            onClick={() => selectPantSize(`40`)}
          >
            40"
          </span>
        </div>
        <div className="sec-header">
          <div>
            <strong>Dresses</strong>
          </div>
          <div>
            <span>View sample</span>
          </div>
        </div>
        <div className="object-sizes">
          <span
            className={dressSize === `2` ? "active" : ""}
            onClick={() => selectDressSize(`2`)}
          >
            2
          </span>
          <span
            className={dressSize === `4` ? "active" : ""}
            onClick={() => selectDressSize(`4`)}
          >
            4
          </span>
          <span
            className={dressSize === `6` ? "active" : ""}
            onClick={() => selectDressSize(`6`)}
          >
            6
          </span>
          <span
            className={dressSize === `8` ? "active" : ""}
            onClick={() => selectDressSize(`8`)}
          >
            8
          </span>
          <span
            className={dressSize === `10` ? "active" : ""}
            onClick={() => selectDressSize(`10`)}
          >
            10
          </span>
          <span
            className={dressSize === `12"` ? "active" : ""}
            onClick={() => selectDressSize(`12`)}
          >
            12
          </span>
          <span
            className={dressSize === `14` ? "active" : ""}
            onClick={() => selectDressSize(`14`)}
          >
            14
          </span>
          <span
            className={dressSize === `16` ? "active" : ""}
            onClick={() => selectDressSize(`16`)}
          >
            16
          </span>
          <span
            className={dressSize === `18` ? "active" : ""}
            onClick={() => selectDressSize(`18`)}
          >
            18
          </span>
          <span
            className={dressSize === `20` ? "active" : ""}
            onClick={() => selectDressSize(`20`)}
          >
            20
          </span>
          <span
            className={dressSize === `22"` ? "active" : ""}
            onClick={() => selectDressSize(`22`)}
          >
            22
          </span>
          <span
            className={dressSize === `24` ? "active" : ""}
            onClick={() => selectDressSize(`24`)}
          >
            24
          </span>
          <span
            className={dressSize === `26` ? "active" : ""}
            onClick={() => selectDressSize(`26`)}
          >
            26
          </span>
        </div>
        <div className="sec-header">
          <div>
            <strong>Body Type</strong>
          </div>
        </div>
        <div className="object-type">
          <div
            className={bodyType === `hourglass` ? "active" : ""}
            onClick={() => selectBodyType(`hourglass`)}
          >
            <img src="/images/illustrations/bodytype-hourglass.png" />
          </div>
          <div
            className={bodyType === `pear` ? "active" : ""}
            onClick={() => selectBodyType(`pear`)}
          >
            <img src="/images/illustrations/bodytype-pear.png" />
          </div>
          <div
            className={bodyType === `apple` ? "active" : ""}
            onClick={() => selectBodyType(`apple`)}
          >
            <img src="/images/illustrations/bodytype-apple.png" />
          </div>
          <div
            className={bodyType === `rectangle` ? "active" : ""}
            onClick={() => selectBodyType(`rectangle`)}
          >
            <img src="/images/illustrations/bodytype-rectangle.png" />
          </div>
          <div
            className={bodyType === `inverted_rectangle` ? "active" : ""}
            onClick={() => selectBodyType(`inverted_rectangle`)}
          >
            <img src="/images/illustrations/bodytype-inverted-rectangle.png" />
          </div>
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
          text={loading ? "loading..." : "Save"}
          disabled={
            loading ||
            Object.keys(errors).length > 0 ||
            !previewUrl ||
            shoeSize === 0 ||
            !clotheSize ||
            !pantSize ||
            !dressSize
          }
        />
      </form>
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
    </>
  );
};

export default ThreeDAvatar;
