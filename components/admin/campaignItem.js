import {
  calculateDateProgress,
  cleanAndFormat,
  formatDate,
  trimString,
} from "@/common/commonFunctions";
import { useState } from "react";
import Progress from "../ui/common/progress";
import BulletWithBg from "../ui/common/bulletWithBg";
import { AiOutlineLink } from "react-icons/ai";
import Badge from "../ui/common/badge";
import { SlOptions } from "react-icons/sl";
import { RiToggleLine } from "react-icons/ri";
import { FaToggleOn } from "react-icons/fa";
import { get, useForm } from "react-hook-form";
import api from "@/api/api";
import { PiToggleLeftFill, PiToggleRightFill } from "react-icons/pi";

const CampaignItem = ({
  campaign,
  onSelect,
  showCheckboxes,
  onDelete,
  onOpen,
}) => {
  const [status, setStatus] = useState(campaign.status);

  let pgColor = null;
  if (status === "active") {
    pgColor = "rgba(31, 193, 107, 1)";
  } else if (status == "ended") {
    pgColor = "rgba(251, 55, 72, 1)";
  } else {
    pgColor = "rgba(225, 228, 234, 1)";
  }

  const [showOptions, setShowOptions] = useState(false);
  const toggleOptions = () => {
    setShowOptions(!showOptions);
  };

  const changeStatus = async () => {
    try {
      const newStatus = status === "active" ? "ended" : "active";
      const response = await api.patch(
        `/dashboard/update-campaign-status/${campaign.id}`,
        { status: newStatus }
      );

      if (response.data.statusCode !== 200) {
        throw new Error(`Failed to delete campaign ${selectedId}`);
      }
      setStatus(newStatus);
    } catch (error) {
      //error.response?.data?.message || error.message;
    }
  };

  const {
    register,
    watch,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const handleSelection = () => {
    // Use campaign.checked from props instead of internal state
    onSelect(campaign.id, !campaign.checked);
  };

  const handleDelete = () => {
    onDelete(campaign.id);
  };

  const handleOpen = () => {
    onOpen(campaign.id);
  };

  return (
    <>
      <div className="campaign">
        <div className="illustration">
          <img src={campaign.media[0]} alt="Campaign illustration" />
        </div>
        <div className="body">
          <div className="toggle">
            {showCheckboxes && (
              <input
                type="checkbox"
                checked={campaign.checked} // Use campaign.checked from props
                onChange={() => handleSelection()}
              />
            )}

            {status === "active" && !showCheckboxes && (
              <PiToggleRightFill
                onClick={() => changeStatus()}
                className="on"
              />
            )}
            {status !== "active" && !showCheckboxes && (
              <PiToggleLeftFill
                style={{ color: "#eeee" }}
                onClick={() => changeStatus()}
                className="on"
              />
            )}

            <div className="options">
              <SlOptions onClick={() => toggleOptions()} />
              {showOptions && (
                <div>
                  <span onClick={() => handleOpen()}>Edit</span>
                  <span onClick={() => handleDelete()}>Delete Campaign</span>
                </div>
              )}
            </div>
          </div>
          <div className="title">
            <h4>{trimString(campaign.title, 60)}</h4>
            <Badge text={campaign.code} type="sky" />
            {campaign.external_link && (
              <span className="link">
                <AiOutlineLink /> Linked
              </span>
            )}
          </div>
          <p>{campaign.description}</p>
          <div className="date">
            <div className="stock-level">
              <span>Start Date: {formatDate(campaign.start_date)}</span>
              <span>End Date: {formatDate(campaign.end_date)}</span>
            </div>
            <Progress
              progressBg="rgba(225, 228, 234, 1)"
              progressColor={pgColor}
              width={calculateDateProgress(
                campaign.start_date,
                campaign.end_date
              )}
            />
          </div>
          <div className="keynotes">
            <BulletWithBg
              pointColor="rgba(82, 88, 102, 1)"
              bgColor="transparent"
              text={cleanAndFormat(campaign.gender)}
              bRadius="6px"
              border="1px solid rgba(225, 228, 234, 1)"
            />
          </div>
          <div className="use-count">
            <span>USED:</span>
            <span>{campaign.total_uses}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default CampaignItem;
