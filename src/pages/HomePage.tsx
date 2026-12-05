import AboutMe from '../components/AboutMe';
import Banner from '../components/Banner';
import Experiences from '../components/Experiences';
import Freelance from '../components/Freelance';
import PersonalProjects from '../components/PersonalProjects';
import ProjectList from '../components/ProjectList';
import Skills from '../components/Skills';

const HomePage = () => {
  return (
    <div className="page-">
      <Banner />
      <AboutMe />
      <Skills />
      <Experiences />
      <Freelance />
      <PersonalProjects />
      <ProjectList />
    </div>
  );
};

export default HomePage;
