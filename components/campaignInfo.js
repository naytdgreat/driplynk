import {
  calculateDateProgress,
  formatDate,
  trimString,
} from "@/common/commonFunctions";
import { CgClose, CgCopy } from "react-icons/cg";
import Badge from "./ui/common/badge";
import Progress from "./ui/common/progress";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import { PiCopyLight } from "react-icons/pi";
import { Toast, useToast } from "@/hooks/toast";

const CampaignInfo = ({ campaign, pgColor }) => {
  const { toasts, addToast, removeToast } = useToast();
  const [showInfo, setShowInfo] = useState(false);

  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setShowInfo(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopy = () => {
    if (campaign?.code) {
      navigator.clipboard
        .writeText(campaign.code)
        .then(() => {
          // Optional: You can add a toast notification or visual feedback here
          console.log("Campaign code copied to clipboard:", campaign.code);
          addToast("Campaign code copied to clipboard", { type: "success" });
          // Optional: You could add state to show a temporary "Copied!" message
          // setShowCopiedFeedback(true);
          // setTimeout(() => setShowCopiedFeedback(false), 2000);
        })
        .catch((err) => {
          addToast("Failed to copy campaign code", { type: "error" });
          // Fallback for older browsers
          const textArea = document.createElement("textarea");
          textArea.value = campaign.code;
          document.body.appendChild(textArea);
          textArea.select();
          try {
            document.execCommand("copy");
            addToast("Campaign code copied to clipboard", { type: "success" });
          } catch (fallbackErr) {
            addToast("Failed to copy campaign code", { type: "error" });
          }
          document.body.removeChild(textArea);
        });
    }
  };

  return (
    <>
      <span ref={buttonRef} onClick={() => setShowInfo(!showInfo)}>
        {campaign.title}
      </span>
      {showInfo && (
        <div ref={dropdownRef} className="overview-container">
          <div style={{ width: "350px" }} className="campaign">
            <div className="close">
              <span onClick={() => setShowInfo(false)}>
                <CgClose />
              </span>
            </div>
            {/* <div className="illustration">
                      <img
                        src={campaign.media[0]}
                        alt="Campaign illustration"
                      />
                    </div> */}
            <div className="body">
              <div className="title">
                <h4>{trimString(campaign.title, 60)}</h4>
                <div>
                  <Badge text={campaign.code} type="sky" />
                  <span onClick={() => handleCopy()} className="copy">
                    <PiCopyLight /> Copy Code
                  </span>
                </div>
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
              <div className="explore">
                <Link href="#">Explore Now</Link>
              </div>
            </div>
          </div>
        </div>
      )}
      <Toast position="absolute" toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default CampaignInfo;
