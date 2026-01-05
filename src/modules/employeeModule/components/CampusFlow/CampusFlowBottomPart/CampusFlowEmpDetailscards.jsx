import React from "react";
import styles from "../CampusFlowBottomPart/CampusFlowEmpDetailsCard.module.css";

// icons
import rightDividerIcon from "assets/Family/dividerRightImg.svg";
import leftDividerIcon from "assets/Family/dividerLeftImg.svg";
import profileIcon from "assets/Family/profile.svg";
import EmployeeDetailsCard from "widgets/EmployeeDetailsCard/EmployeeDetailsCard";

const employeeList = Array.from({ length: 8 }, (_, i) => ({
  name: "Venkateswarao Boppana",
  emp_id: "EMP ID: HYD 09817298",
  role: "Designation",
  phoneNumber: "9876543210",
  email: "venkatesh@company.com",
}));

const CampusFlowBioDataCard = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.cardGrid}>
        {employeeList.map((emp, index) => (
          <EmployeeDetailsCard
            key={index}
            titleLable="Employee Name"
            name={emp.name}
            emp_id={emp.emp_id}
            role={emp.role}
            profileIcon={profileIcon}
            leftDividerIcon={leftDividerIcon}
            rightDividerIcon={rightDividerIcon}
            phoneNumber={emp.phoneNumber}
            email={emp.email}
          />
        ))}
      </div>

      {/* Pagination footer (static for now) */}
      <div className={styles.footer}>
        <span>Showing 1 to 8 of 54 Entries</span>
        <div className={styles.pagination}>
          <button className={styles.prev}>Prev</button>
          <button className={styles.next}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default CampusFlowBioDataCard;
