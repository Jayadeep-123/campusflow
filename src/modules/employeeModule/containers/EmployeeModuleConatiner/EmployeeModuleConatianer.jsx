import React from "react";
import { Routes, Route, useNavigate, useParams, Outlet, Navigate, useLocation } from "react-router-dom";

// --- 🧩 Components ---
import EmployeeOnboardingHeader from "../../components/EmployeeModuleHeaderComponent/EmployeeOnboardingHeader";
import OnBoardingEmployeeNav from "../../components/OnBoardingStatus/OnBoardingEmployeeNav/OnBoardingEmployeeNav";
import AddSalaryDetails from "../../components/OnBoardingStatus/EmployeeNavOverview/AddSalaryDetails";
import EmployeeChecklist from "../../components/OnBoardingStatus/DOChecklist/EmployeeChecklist";
import EmployeeProfileContainer from "../EmployeeProfileContainer/EmployeeProfileConytainer";
import OnBoardingStatusLayout from "../../components/OnBoardingStatus/EmployeeonBoardingTable/OnBoardingStatusLayout";
import SkillTestApprovalHeader from "../../components/SkillTestProfileCard/SkillTestApprovalHeader";
import SkillTestView from "../../components/SkillTestProfileCard/SkillTestView";

import Styles from "./EmployeeModuleConatiner.module.css";

// ============================================================================
// 1. DETAIL LAYOUT WRAPPER
// ============================================================================
const EmployeeDetailLayout = ({ role }) => {
  const navigate = useNavigate();
  const { employeeId } = useParams();
  const location = useLocation();

  const isSkillTest = location.pathname.includes("skill-test");
  const isSalary = location.pathname.includes("salary");
  const isChecklist = location.pathname.includes("checklist");
  // Check 'onboarding' but exclude salary/checklist if they are nested under it to avoid confusing the header
  // Actually, for Salary/Checklist we usually want specific steps 2 or 3.
  const isOnboarding = location.pathname.includes("onboarding") && !isSalary && !isChecklist;

  const getStep = () => {
    if (isSkillTest) return 0;
    if (isOnboarding) return 1;
    if (isSalary) return 2;
    if (isChecklist) return role === "DO" ? 3 : 2;
    return 0;
  };

  const getSubHeading = () => {
    if (isSkillTest) return "Skill Test Approval";
    if (isSalary) return "Add Salary Details";
    if (isChecklist) return "CheckList";
    return "Employee Preview";
  };

  const getBaseScopeUrl = () => {
    if (role === "HR") return "/scopes/employee/hr-review";
    if (role === "CO") return "/scopes/employee/co-review";
    return "/scopes/employee/do-review";
  };

  const handleBack = () => {
    const baseUrl = getBaseScopeUrl();
    if (isSalary || isChecklist) {
      navigate(`${baseUrl}/${employeeId}/onboarding/working-info`);
    } else {
      navigate(`${baseUrl}/onboarding`);
    }
  };

  return (
    <div className={Styles.widthpp}>
      <div className={Styles.moduleWrapper}>
        {isSkillTest ? (
         <SkillTestApprovalHeader 
             onBack={() => navigate(`${getBaseScopeUrl()}/skillTest`)} 
          />
        ) : (
          <EmployeeOnboardingHeader
            step={getStep()}
            totalSteps={role === "DO" ? 3 : 2}
            subHeading={getSubHeading()}
            onBack={handleBack}
          />
        )}
        <div className={Styles.mainContainer}>
          {!isSkillTest && <EmployeeProfileContainer employeeId={employeeId} />}
          <div className={Styles.navSection}>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. MAIN CONTAINER
// ============================================================================
const EmployeeModuleContainer = ({ role }) => {
  const navigate = useNavigate();

  const getBasePath = () => {
    if (role === "HR") return "/scopes/employee/hr-review";
    if (role === "CO") return "/scopes/employee/co-review";
    return "/scopes/employee/do-review";
  };

  const handleEmployeeSelect = (employee) => {
    const empId = employee.id || employee._id || employee.employeeId;
    if (!empId) {
      console.error("Employee ID missing:", employee);
      return;
    }

    const basePath = getBasePath();
    const status = employee.status || "";

    if (status === "Skill Test Approval" || employee.skillTest === true) {
      navigate(`${basePath}/${empId}/skill-test`);
      return;
    }

    if (role === 'HR') {
       navigate(`${basePath}/${empId}/onboarding/working-info`);
       return;
    }

    if (status === "Completed") {
      // ✅ UPDATED: Points to onboarding/checklist
      navigate(`${basePath}/${empId}/onboarding/checklist`);
    } else {
      navigate(`${basePath}/${empId}/onboarding/working-info`);
    }
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to="onboarding" replace />} />

      <Route 
        path="onboarding" 
        element={<div className={Styles.widthpptable}><OnBoardingStatusLayout role={role} onEmployeeSelect={handleEmployeeSelect} /></div>} 
      />
      <Route 
        path="skillTest" 
        element={<div className={Styles.widthpptable}><OnBoardingStatusLayout role={role} onEmployeeSelect={handleEmployeeSelect} /></div>} 
      />

      <Route path=":employeeId" element={<EmployeeDetailLayout role={role} />}>
        <Route index element={<Navigate to="onboarding/working-info" replace />} />

        {/* ⚠️ SPECIFIC ROUTES FIRST (Salary & Checklist) */}
        
        {/* 1. Salary - ✅ UPDATED PATH */}
        <Route 
          path="onboarding/salary" 
          element={<WrapperSalary />} 
        />

        {/* 2. Checklist - ✅ UPDATED PATH */}
        <Route 
          path="onboarding/checklist" 
          element={<EmployeeChecklist role={role} onBack={() => navigate(-1)}/>} 
        />

        {/* 3. Onboarding Flow (Dynamic :stepId) - MUST BE AFTER SPECIFIC ROUTES */}
        <Route 
          path="onboarding/:stepId" 
          element={<WrapperOnboarding role={role} />} 
        />
<Route 
            path="skill-test" 
            element={<SkillTestView />} 
         />
      </Route>
    </Routes>
  );
};

// ============================================================================
// 3. HELPER WRAPPERS
// ============================================================================

const WrapperOnboarding = ({ role }) => {
  const navigate = useNavigate();
  return (
    <OnBoardingEmployeeNav
      role={role}
      // ✅ UPDATED: Navigates to onboarding/salary or onboarding/checklist
      onFinish={() => role === 'DO' ? navigate("../onboarding/salary") : navigate("../onboarding/checklist")}
    />
  );
};

const WrapperSalary = () => {
  const navigate = useNavigate();
  return (
    <AddSalaryDetails
      // Back to last onboarding step
      onBack={() => navigate("../onboarding/account-info")} 
      // Next to checklist
      onSubmitComplete={() => navigate("../onboarding/checklist")}     
    />
  );
};

export default EmployeeModuleContainer;