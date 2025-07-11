import { useForm } from "react-hook-form";
import Input from "../../forms/input";
import { useState } from "react";
import Backdrop from "../../common/backdrop";

const ProfileEdit = () => {
  const {
    register: register1,
    watch: watch1,
    handleSubmit: handleSubmit1,
    formState: { errors: errors1 },
  } = useForm({
    mode: "onChange", // Add this line
  });

  const [showAlert, setShowAlert] = useState();
  const toggleRemovalDisplay = (id) => {
    setShowAlert(!showAlert);
  };
  const deactivateAccount = () => {
    console.log("User Account Deleted");
  };

  const editProfile = (data) => {
    console.log(data);
  };

  return (
    <div className="profile-edit">
      <h4 className="tab-header">Edit Profile</h4>

      <form onSubmit={handleSubmit1(editProfile)}>
        <div className="profile-card">
          <div className="thumbnail">
            <img src="/images/illustrations/avatar.png" alt="avatar" />
            <div className="change-avatar">
              <label htmlFor="profile-avatar">
                <img src="/images/icons/camera-circle.png" alt="camera" />
              </label>
              <input
                type="file"
                name="avatar"
                id="profile-avatar"
                {...register1("avatar")}
              />
            </div>
          </div>
          <div className="details">
            <h1>Kevin Andrews</h1>
            <span>kevinandrews@gmail.com</span>
          </div>
        </div>
        <Input
          type="text"
          name="name"
          label="Full name"
          placeholder="enter full name"
          inputThumbnail="/images/icons/user.svg"
          errors={errors1.name}
          width="full"
          {...register1("name", {
            required: "Full name is required",
          })}
        />
        <Input
          type="email"
          id="email"
          name="email"
          label="Email"
          placeholder="enter email address"
          inputThumbnail="/images/icons/mail.svg"
          hasShow={false}
          errors={errors1.email}
          width="full"
          {...register1("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email address",
            },
          })}
        />

        <hr />

        <div className="d-acct">
          <span onClick={toggleRemovalDisplay}>Delete Account Profile</span>
          <img src="/images/icons/arrow-right.svg" alt="arrow-right" />
        </div>

        <div className="submit">
          <button type="submit">Save</button>
        </div>
      </form>
      <div className={`modaly cart-remove ${showAlert ? "show" : ""}`}>
        <Backdrop />
        <div className="action-container">
          <div className="action-modal">
            <div className="body">
              <div>
                <img src="/images/icons/alert-fill.svg" />
              </div>
              <h4>Delete Account</h4>
              <span>Are you sure you want to delete your account?</span>
            </div>
            <div className="btn-group">
              <button
                className="dcancel"
                onClick={() => toggleRemovalDisplay(null)}
              >
                Cancel
              </button>
              <button className="dcommit" onClick={deactivateAccount}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;
