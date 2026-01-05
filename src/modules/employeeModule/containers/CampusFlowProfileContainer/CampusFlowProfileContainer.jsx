
import CamnpusFlowImage from "modules/employeeModule/components/CampusFlow/CampusFlowProfileComponent/CamnpusFlowImage";
import styles from "../CampusFlowProfileContainer/CampusFlowProfileContanier.module.css";
import CampusFlowProfileLeft from "modules/employeeModule/components/CampusFlow/CampusFlowProfileComponent/CampusFlowProfleLeft";



const CampusFlowProfileContainer = () => {
    return(
        <div className={styles.Campus_profile_container}>
            <CamnpusFlowImage/>
            <CampusFlowProfileLeft/>
        </div>
    );
}
export default CampusFlowProfileContainer;