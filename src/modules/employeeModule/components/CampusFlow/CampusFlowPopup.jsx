import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate hook
import styles from "./CampusFlowPopup.module.css";
import backArrow from "../../../../assets/campusFlowIcons/BackArrow.svg";
import Dropdown from "../../../../widgets/Dropdown/Dropdown";
import Button from "widgets/Button/Button";
import rightarrow from "assets/managermappingsearch/rightarrow";

const CampusFlowPopup = () => {
  const navigate = useNavigate(); // Initialize the navigate function

  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedBusinessType, setSelectedBusinessType] = useState("");
  const [selectedCampus, setSelectedCampus] = useState("");

  const locationList = ["Bangalore", "Hyderabad", "Chennai", "Mumbai", "Delhi", "Pune"];
  const businessTypeList = ["Tech", "Consulting", "Finance", "Education", "Healthcare"];
  const campusList = ["Main Campus", "North Campus", "South Campus", "East Campus", "West Campus"];

  const handleLocationChange = (e) => setSelectedLocation(e.target.value);
  const handleBusinessTypeChange = (e) => setSelectedBusinessType(e.target.value);
  const handleCampusChange = (e) => setSelectedCampus(e.target.value);

  // Button click handler function for routing
  const handleCheckEmployees = () => {
  // Use the relative path defined in your App.js
  navigate('/scopes/employee/campus-flow-popup/campusflowpage', {
    state: {
      location: selectedLocation,
      businessType: selectedBusinessType,
      campus: selectedCampus,
    }
  });
};

  return (
    <div className={styles.popupContainer}>
      {/* Header */}
      <div className={styles.header}>
        <img
          src={backArrow}
          alt="Back"
          className={styles.backIcon}
          onClick={() => navigate(-1)} // Go back when clicking the back icon
        />
        <h2 className={styles.title}>Campus Flow</h2>
      </div>

      {/* Body */}
      <div className={styles.content}>
        {/* First Dropdown: Location */}
        <Dropdown
          dropdownname="Location"
          name="Location"
          results={locationList}
          value={selectedLocation}
          onChange={handleLocationChange}
        />

        {/* Second Dropdown: Business Type */}
        <Dropdown
          dropdownname="Business Type"
          name="Business Type"
          results={businessTypeList}
          value={selectedBusinessType}
          onChange={handleBusinessTypeChange}
        />

        {/* Third Dropdown: Campus */}
        <Dropdown
          dropdownname="Campus"
          name="Campus"
          results={campusList}
          value={selectedCampus}
          onChange={handleCampusChange}
        />

        {/* Check Employees Button */}
        <div className={styles.buttonContainer}>
          <Button
            buttonname="Check Employees"
            righticon={rightarrow} // SVG icon used here
            onClick={handleCheckEmployees} // Function to handle the button click
            variant="primary" // Add any style variant if needed
            width="199px" // Make the button full-width
          />
        </div>
      </div>
    </div>
  );
};

export default CampusFlowPopup;
