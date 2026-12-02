import AboutMe from '../components/AboutMe';
import Banner from '../components/Banner';
import Experiences from '../components/Experiences';
import ProjectList from '../components/ProjectList';
import Skills from '../components/Skills';

const HomePage = () => {
  return (
    <div className="page-">
      <Banner />
      <AboutMe />
      <Skills />
      <Experiences />
      <ProjectList />
    </div>
  );
};

export default HomePage;
