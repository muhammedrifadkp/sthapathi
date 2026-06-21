import BestServices from "./Bestservices";
import ChatBox from "./Chatbox";
import ChooseUs from "./Choose";
import FeaturedProjects from "./FeaturedProjects";
import Hero from "./Hero";
import ShowReviews from "./Reviews";
import Welcome from "./welcome";

function Home() {
  return (
    <div >
      
      <Hero/>
      <ChooseUs/>
      <Welcome/>
      <BestServices/>
      <ChatBox/>
      <FeaturedProjects/>
      <ShowReviews />
      <br /><br />
    </div>
  
  );
}

export default Home;
