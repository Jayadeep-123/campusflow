import CampusFlowMiddle from "modules/employeeModule/components/CampusFlow/CampusFlowMiddlePart/CampusFlowMiddle";
import CampusFlowProfileContainer from "../CampusFlowProfileContainer/CampusFlowProfileContainer";
import Styles from "../CampusFlowContainer/CampusFlowContainer.module.css";
import CampusFlowBottm from "modules/employeeModule/components/CampusFlow/CampusFlowBottomPart/CampusFlowBottom";
const CampusFlowContainer = () => {
    return(
        <div className={Styles.CampusFlowContainer}>
            <CampusFlowProfileContainer/>
            <CampusFlowMiddle/>
            <CampusFlowBottm/>
        </div>
    );
};
export default CampusFlowContainer;