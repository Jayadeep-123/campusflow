import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../useAuth";
import styles from "./EmployeeLanding.module.css";
import EmployeeCardWithoutCheckBox from "../../../../widgets/Cards/EmployeeCard/EmployeeCardWithoutCheckBox.jsx";
import SelectEmployeeTypeModal from "../SelectEmployeeTypeModal/SelectEmployeeTypeModal";
import EmployeeModuleHeader from "../EmployeeLandingPage/EmployeeModuleHeader/EmployeeModuleHeader";
import empprofile from 'assets/managermappingsearch/empprofile.svg';
import blueLine from 'assets/managermappingsearch/bluefilterline.svg';

/* ---------------- ICONS ---------------- */

const PlusIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path
      d="M13.8333 0C14.2919 0 14.7318 0.18218 15.056 0.506462C15.3803 0.830743 15.5625 1.27056 15.5625 1.72917V12.1042H25.9375C26.3961 12.1042 26.8359 12.2863 27.1602 12.6106C27.4845 12.9349 27.6667 13.3747 27.6667 13.8333C27.6667 14.2919 27.4845 14.7318 27.1602 15.056C26.8359 15.3803 26.3961 15.5625 25.9375 15.5625H15.5625V25.9375C15.5625 26.3961 15.3803 26.8359 15.056 27.1602C14.7318 27.4845 14.2919 27.6667 13.8333 27.6667C13.3747 27.6667 12.9349 27.4845 12.6106 27.1602C12.2863 26.8359 12.1042 26.3961 12.1042 25.9375V15.5625H1.72917C1.27056 15.5625 0.830743 15.3803 0.506462 15.056C0.18218 14.7318 0 14.2919 0 13.8333C0 13.3747 0.18218 12.9349 0.506462 12.6106C0.830743 12.2863 1.27056 12.1042 1.72917 12.1042H12.1042V1.72917C12.1042 1.27056 12.2863 0.830743 12.6106 0.506462C12.9349 0.18218 13.3747 0 13.8333 0Z"
      fill="url(#paint0_linear)"
    />
    <defs>
      <linearGradient id="paint0_linear" x1="0" y1="0" x2="17" y2="33">
        <stop stopColor="#FF2525" />
        <stop offset="1" stopColor="#B10BE8" />
      </linearGradient>
    </defs>
  </svg>
);

const StatusIcon = () => (
  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M19.5745 8.99618C19.8373 11.1531 19.3527 13.335 18.2016 15.1779C17.0504 17.0209 15.3023 18.4135 13.2487 19.1236C11.1951 19.8337 8.96012 19.8184 6.91646 19.0801C4.8728 18.3419 3.14397 16.9254 2.01825 15.0668C1.89573 14.8647 1.8585 14.6223 1.91473 14.3928C1.97096 14.1633 2.11606 13.9656 2.3181 13.843C2.52014 13.7205 2.76257 13.6833 2.99207 13.7395C3.22156 13.7958 3.41932 13.9409 3.54184 14.1429C4.14823 15.1442 4.97445 15.9945 5.95795 16.6294C6.94146 17.2644 8.0565 17.6673 9.21869 17.8077C10.3809 17.948 11.5598 17.8223 12.6662 17.4398C13.7726 17.0573 14.7775 16.4282 15.6049 15.6001C16.4323 14.772 17.0605 13.7665 17.442 12.6597C17.8234 11.553 17.9482 10.374 17.8067 9.2119C17.6653 8.04984 17.2614 6.93516 16.6256 5.95222C15.9898 4.96928 15.1388 4.14384 14.1369 3.53834C13.9347 3.41613 13.7893 3.21862 13.7328 2.98923C13.6762 2.75985 13.7131 2.51739 13.8353 2.31519C13.9575 2.11299 14.155 1.96762 14.3844 1.91105C14.6137 1.85449 14.8562 1.89136 15.0584 2.01356C16.2914 2.75883 17.3387 3.77476 18.1211 4.98449C18.9035 6.19421 19.4005 7.56604 19.5745 8.99618ZM11.332 1.83187C11.332 2.14682 11.2069 2.44887 10.9842 2.67157C10.7614 2.89428 10.4594 3.01939 10.1444 3.01939C9.8295 3.01939 9.52745 2.89428 9.30475 2.67157C9.08204 2.44887 8.95693 2.14682 8.95693 1.83187C8.95693 1.51692 9.08204 1.21487 9.30475 0.992165C9.52745 0.769462 9.8295 0.644348 10.1444 0.644348C10.4594 0.644348 10.7614 0.769462 10.9842 0.992165C11.2069 1.21487 11.332 1.51692 11.332 1.83187ZM3.97409 6.58195C4.0533 6.44685 4.105 6.29741 4.12621 6.14224C4.14743 5.98707 4.13774 5.82924 4.09771 5.67784C4.05768 5.52643 3.9881 5.38443 3.89297 5.26003C3.79784 5.13562 3.67904 5.03126 3.54341 4.95295C3.40779 4.87465 3.25801 4.82394 3.1027 4.80375C2.9474 4.78357 2.78964 4.7943 2.6385 4.83533C2.48736 4.87637 2.34583 4.94689 2.22206 5.04284C2.09828 5.1388 1.99471 5.25829 1.91731 5.39443C1.76232 5.66703 1.72144 5.98988 1.80361 6.29251C1.88577 6.59514 2.0843 6.85299 2.35587 7.00978C2.62744 7.16658 2.95 7.20959 3.25317 7.12944C3.55634 7.04929 3.8155 6.85248 3.97409 6.58195ZM1.83181 8.95699C2.14676 8.95699 2.44881 9.0821 2.67151 9.30481C2.89421 9.52751 3.01933 9.82956 3.01933 10.1445C3.01933 10.4595 2.89421 10.7615 2.67151 10.9842C2.44881 11.2069 2.14676 11.332 1.83181 11.332C1.51686 11.332 1.21481 11.2069 0.992104 10.9842C0.769401 10.7615 0.644287 10.4595 0.644287 10.1445C0.644287 9.82956 0.769401 9.52751 0.992104 9.30481C1.21481 9.0821 1.51686 8.95699 1.83181 8.95699ZM6.58189 3.97416C6.71803 3.89675 6.83752 3.79318 6.93347 3.66941C7.02943 3.54563 7.09995 3.4041 7.14099 3.25296C7.18202 3.10183 7.19275 2.94406 7.17256 2.78876C7.15238 2.63346 7.10167 2.48368 7.02337 2.34805C6.94506 2.21242 6.8407 2.09362 6.71629 1.99849C6.59188 1.90336 6.44989 1.83378 6.29848 1.79375C6.14707 1.75372 5.98924 1.74403 5.83408 1.76525C5.67891 1.78647 5.52947 1.83817 5.39437 1.91737C5.12384 2.07596 4.92703 2.33512 4.84688 2.63829C4.76672 2.94146 4.80974 3.26403 4.96653 3.5356C5.12333 3.80717 5.38118 4.0057 5.68381 4.08786C5.98644 4.17002 6.30928 4.12915 6.58189 3.97416Z" fill="black" stroke="black" stroke-width="1.28872" />
  </svg>

);

const ManagementIcon = () => (
  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.5268 14.9348V11.1257C18.5268 10.7326 18.3706 10.3556 18.0927 10.0777C17.8147 9.7997 17.4377 9.64354 17.0446 9.64354H11.1161V5.83444C11.8146 5.65407 12.4235 5.22511 12.8284 4.62797C13.2333 4.03083 13.4066 3.30651 13.3157 2.59077C13.2247 1.87503 12.8759 1.21702 12.3346 0.740079C11.7932 0.263134 11.0965 0 10.375 0C9.65351 0 8.95679 0.263134 8.41544 0.740079C7.87408 1.21702 7.52525 1.87503 7.43434 2.59077C7.34343 3.30651 7.51668 4.03083 7.92161 4.62797C8.32654 5.22511 8.93535 5.65407 9.63393 5.83444V9.64354H3.70536C3.31227 9.64354 2.93528 9.7997 2.65733 10.0777C2.37937 10.3556 2.22322 10.7326 2.22322 11.1257V14.9348C1.52464 15.1152 0.91583 15.5441 0.5109 16.1413C0.10597 16.7384 -0.067277 17.4627 0.0236335 18.1785C0.114544 18.8942 0.46337 19.5522 1.00473 20.0292C1.54608 20.5061 2.2428 20.7692 2.96429 20.7692C3.68578 20.7692 4.3825 20.5061 4.92385 20.0292C5.46521 19.5522 5.81404 18.8942 5.90495 18.1785C5.99586 17.4627 5.82261 16.7384 5.41768 16.1413C5.01275 15.5441 4.40394 15.1152 3.70536 14.9348V11.1257H17.0446V14.9348C16.3461 15.1152 15.7372 15.5441 15.3323 16.1413C14.9274 16.7384 14.7541 17.4627 14.8451 18.1785C14.936 18.8942 15.2848 19.5522 15.8261 20.0292C16.3675 20.5061 17.0642 20.7692 17.7857 20.7692C18.5072 20.7692 19.2039 20.5061 19.7453 20.0292C20.2866 19.5522 20.6355 18.8942 20.7264 18.1785C20.8173 17.4627 20.644 16.7384 20.2391 16.1413C19.8342 15.5441 19.2254 15.1152 18.5268 14.9348ZM4.44643 17.7953C4.44643 18.0885 4.35951 18.375 4.19665 18.6188C4.03379 18.8625 3.80231 19.0525 3.53148 19.1646C3.26066 19.2768 2.96265 19.3062 2.67514 19.249C2.38763 19.1918 2.12354 19.0506 1.91626 18.8434C1.70898 18.6361 1.56782 18.372 1.51063 18.0845C1.45344 17.797 1.48279 17.499 1.59497 17.2281C1.70715 16.9573 1.89712 16.7258 2.14086 16.563C2.38459 16.4001 2.67115 16.3132 2.96429 16.3132C3.35738 16.3132 3.73437 16.4693 4.01232 16.7473C4.29028 17.0252 4.44643 17.4022 4.44643 17.7953ZM8.89286 2.97391C8.89286 2.68077 8.97978 2.39421 9.14264 2.15047C9.3055 1.90673 9.53698 1.71676 9.80781 1.60458C10.0786 1.4924 10.3766 1.46305 10.6642 1.52024C10.9517 1.57743 11.2158 1.71859 11.423 1.92587C11.6303 2.13315 11.7715 2.39725 11.8287 2.68475C11.8859 2.97226 11.8565 3.27027 11.7443 3.5411C11.6321 3.81192 11.4422 4.0434 11.1984 4.20626C10.9547 4.36912 10.6681 4.45605 10.375 4.45605C9.98191 4.45605 9.60492 4.29989 9.32697 4.02194C9.04901 3.74398 8.89286 3.36699 8.89286 2.97391ZM17.7857 19.2775C17.4926 19.2775 17.206 19.1905 16.9623 19.0277C16.7185 18.8648 16.5286 18.6333 16.4164 18.3625C16.3042 18.0917 16.2749 17.7937 16.332 17.5062C16.3892 17.2187 16.5304 16.9546 16.7377 16.7473C16.945 16.54 17.2091 16.3988 17.4966 16.3417C17.7841 16.2845 18.0821 16.3138 18.3529 16.426C18.6237 16.5382 18.8552 16.7282 19.0181 16.9719C19.1809 17.2156 19.2679 17.5022 19.2679 17.7953C19.2679 18.1884 19.1117 18.5654 18.8337 18.8434C18.5558 19.1213 18.1788 19.2775 17.7857 19.2775Z" fill="black" />
  </svg>

);

/* ---------------- COMPONENT ---------------- */

const EmployeeLanding = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [showTypeModal, setShowTypeModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const getRolePrefix = () => {
    const role = user?.roles?.[0] || "DO";
    return role.toLowerCase();
  };

  const handleSubmitEmployeeType = (employeeType, isSkip) => {
    const prefix = getRolePrefix();

    if (employeeType === "Teach" && !isSkip) {
      navigate(`/scopes/employee/${prefix}-employee-onboarding/skilltest`, {
        state: { employeeType },
      });
    } else {
      navigate(`/scopes/employee/${prefix}-new-employee-onboarding/basic-info`, {
        state: {
          employeeType: "Non Teach",
          skipSkillTest: true,
        },
      });
    }

    setShowTypeModal(false);
  };

  const handleOnboardingStatusClick = () => {
    navigate(`/scopes/employee/${getRolePrefix()}-review/onboarding`);
  };

  const handleManagerMappingClick = () => {
    navigate("/scopes/employee/employeeManager/manage");
  };

  const handleSearchChange = (value) => setSearchTerm(value);

  const handleSearchSubmit = () => {
    if (searchTerm.trim()) {
      navigate(`/scopes/employee/overview/${searchTerm}`);
    }
  };

  const employee = {
    id: "HYD 5627182",
    name: "Devansh.N",
    dept: "IT Cell",
    image: empprofile,
    styleImg:blueLine,
    level: "Level 4",
    status: "Permanent",
  };

  return (
    <div className={styles.wrapper_container}>
      <EmployeeModuleHeader
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
      />
      <h4 className={styles.recentSearchTitle}>Recent Search</h4>
      <div className={styles.employeeGrid}>
        {Array.from({ length: 6 }).map((_, index) => (
          <EmployeeCardWithoutCheckBox
            key={index}
            employee={employee}
          />
        ))}
      </div>



      <h2 className={styles.heading}>Additional Features</h2>

      <div className={styles.cardContainer}>
        <div
          className={`${styles.card} ${styles.cardPink}`}
          onClick={() => setShowTypeModal(true)}
        >
          <div className={styles.cardHeader}>
            <PlusIcon />
          </div>
          <div className={styles.cardContent}>
            <h3>Onboard New Employee</h3>
            <p>Create a new employee profile and assign roles.</p>
          </div>
        </div>

        <div
          className={`${styles.card} ${styles.cardBlue}`}
          onClick={handleOnboardingStatusClick}
        >
          <div className={styles.cardHeader}>
            <StatusIcon />
          </div>
          <div className={styles.cardContent}>
            <h3>On Boarding Status</h3>
            <p>Check the onboarding progress and pending tasks.</p>
          </div>
        </div>

        <div
          className={`${styles.card} ${styles.cardGreen}`}
          onClick={handleManagerMappingClick}
        >
          <div className={styles.cardHeader}>
            <ManagementIcon />
          </div>
          <div className={styles.cardContent}>
            <h3>Employee Management</h3>
            <p>Manage mapping, campuses, and reporting managers.</p>
          </div>
        </div>
      </div>

      <SelectEmployeeTypeModal
        open={showTypeModal}
        onClose={() => setShowTypeModal(false)}
        onSubmit={handleSubmitEmployeeType}
      />
    </div>
  );
};

export default EmployeeLanding;
