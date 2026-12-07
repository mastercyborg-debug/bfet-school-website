import AcademicsHero from "../component/academics/AcademicsHero";
import AcademicOverview from "../component/academics/AcademicOverview"
import CrecheProgram from "../component/academics/CrecheProgram";
import PreschoolProgram from "../component/academics/PreschoolProgram";
import PrimaryEducation from "../component/academics/PrimaryEducation";
import CollegeEducation from "../component/academics/CollegeEducation";
import LearningApproach from "../component/academics/LearningApproach"; 
import AcademicAchievements from "../component/academics/AcademicAchievements";
function Academics() {
  return (
    <>
    <AcademicsHero/>
    <AcademicOverview/>
    <CrecheProgram/>
    <PreschoolProgram/>
    <PrimaryEducation/> 
    <CollegeEducation/> 
    <LearningApproach/> 
    <AcademicAchievements/> 
  
    </>
    
  );
}

export default Academics;
