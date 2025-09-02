"use client";
import "../../../../src/styles/styles.css";
import "../../../../src/styles/login.css";
import { useForm } from "react-hook-form";
import SubmitButton from "../../forms/submitButton";
import { useState, useEffect } from "react"; // Added useEffect
import { usePathname, useRouter } from "next/navigation";
import { Toast, useToast } from "@/hooks/toast";
import api from "@/api/api";

const ThreeDAvatar = ({ bodyData }) => {
  const pathname = usePathname();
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

  // Initialize form with bodyData when component mounts or bodyData changes
  useEffect(() => {
    if (bodyData) {
      setGender(bodyData.gender || "male");
      setShoeSize(parseInt(bodyData.shoe_size) || 0);
      setClotheSize(bodyData.shirt_size || null);
      setPantSize(bodyData.pant_size || null);
      setDressSize(bodyData.dress_size || null);
      setbodyType(bodyData.body_type || null);

      // Set preview URL if image exists
      if (bodyData.vto_image) {
        setPreviewUrl(bodyData.vto_image);
      }

      // Set appropriate body types based on gender
      setBodyTypes((bodyData.gender || "male") === "male" ? maleBT : femaleBT);
    }
  }, [bodyData]);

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

  const maleBT = [
    {
      id: 1,
      name: "ectomorph",
      image: "/images/illustrations/ectomorph.png",
    },
    { id: 2, name: "mesomorph", image: "/images/illustrations/mesomorph.png" },
    {
      id: 3,
      name: "rectangle",
      image: "/images/illustrations/rectangle-male.png",
    },
    { id: 4, name: "endomorph", image: "/images/illustrations/endomorph.png" },
    {
      id: 5,
      name: "inverted triange",
      image: "/images/illustrations/inverted-triangle.png",
    },
  ];

  const femaleBT = [
    {
      id: 1,
      name: "hourglass",
      image: "/images/illustrations/hourglass.png",
    },
    { id: 2, name: "pear", image: "/images/illustrations/pear.png" },
    {
      id: 3,
      name: "apple",
      image: "/images/illustrations/apple.png",
    },
    {
      id: 4,
      name: "rectangle ",
      image: "/images/illustrations/rectangle-female.png",
    },
    {
      id: 5,
      name: "inverted triangle",
      image: "/images/illustrations/inverted-triangle-female.png",
    },
  ];

  const [bodyTypes, setBodyTypes] = useState(maleBT);

  const handleGender = (selectedGender) => {
    setGender(selectedGender);
    setBodyTypes(selectedGender === "male" ? maleBT : femaleBT);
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
    mode: "onChange",
  });

  const onSubmit = async (formData) => {
    try {
      const formDataToSend = new FormData();

      if (selectedFile) {
        formDataToSend.append("body_data[vto_image]", selectedFile);
      }

      formDataToSend.append("body_data[gender]", gender);
      formDataToSend.append("body_data[shoe_size]", shoeSize);
      formDataToSend.append("body_data[shirt_size]", clotheSize);
      formDataToSend.append("body_data[pant_size]", pantSize);
      formDataToSend.append("body_data[dress_size]", dressSize);
      formDataToSend.append("body_data[body_type]", bodyType);

      const response = await updateData(formDataToSend);
      console.log(response);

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

  const updateData = async (formData) => {
    try {
      setLoading(true);
      const response = await api.post(`/user/profile`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setLoading(false);
      return response.data;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const onFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      addToast("Only JPG, PNG, and PDF files are allowed", {
        type: "error",
        heading: "File type not allowed",
      });
      return;
    }

    const maxSize = 40 * 1024 * 1024;
    if (file.size > maxSize) {
      addToast("File size exceeds 40MB limit", {
        type: "error",
        heading: "File Too Big",
      });
      return;
    }

    if (file.type.includes("image")) {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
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
          setSelectedFile(file);
          setPreviewUrl(objectUrl);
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
    } else {
      setSelectedFile(file);
      console.log("PDF added to FormData:", file.name);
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
            className={dressSize === `12` ? "active" : ""}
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
            className={dressSize === `22` ? "active" : ""}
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
          {bodyTypes.map((type) => (
            <div
              key={type.id}
              className={bodyType === type.name ? "active" : ""}
              onClick={() => selectBodyType(type.name)}
            >
              <img src={type.image} alt={type.name} />
            </div>
          ))}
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
            <img src="/images/icons/minus.svg" alt="Decrease" />
          </span>
          <span>{shoeSize}</span>
          <span onClick={() => updateShoeCount("inc")}>
            <img src="/images/icons/add.svg" alt="Increase" />
          </span>
        </div>

        <SubmitButton
          type="submit"
          text={loading ? "loading..." : "Save"}
          disabled={
            loading ||
            Object.keys(errors).length > 0 ||
            (!previewUrl && !bodyData?.vto_image) || // Allow submission if we have existing image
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
                  src={
                    gender == "male"
                      ? "/images/illustrations/sample-photo.png"
                      : "/images/illustrations/sample-photo-female.png"
                  }
                  alt="sample-photo"
                />
              </div>
              <span onClick={toggleClose}>
                <img src="/images/icons/close.svg" alt="Close" />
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
