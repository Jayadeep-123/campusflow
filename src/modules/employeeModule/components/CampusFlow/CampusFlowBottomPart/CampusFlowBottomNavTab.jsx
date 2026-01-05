import styles from "./CampusFlowBottomNavTab.module.css";
import SearchBox from "widgets/Searchbox/Searchbox";
import { searchicon } from "assets/onboarding_status_table/searchicon";

const departments = [
  "Academics",
  "Management",
  "Finance Accounts",
  "Marketing",
  "Operations",
  "Personal & Admin",
  "Purchase & Logistics",
  "IT",
  "Legal",
  "HR",
  "Sales",
  "Academic Analytics",
  "Admissions",
];

const CampusFlowBottomNavTab = () => {
  return (
    <div className={styles.wrapper}>
      {/* Top bar */}
      <div className={styles.topBar}>
        <h3>Departments</h3>
        <SearchBox
          searchicon={searchicon}
          placeholder="Search for anything"
          type="rectangle"
          width="331px"
          
        />
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        {departments.map((dept, index) => (
          <button
            key={dept}
            className={`${styles.tab} ${
              index === 0 ? styles.activeTab : ""
            }`}
          >
            {dept}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CampusFlowBottomNavTab;
