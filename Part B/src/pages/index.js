// Import the navigation bar component
import { Nav } from "../components/global-comps";

// This component renders the homepage content for Part B
export default function HomePageContent() {
  return (    
    <div>
      {/* Render the top navigation bar */}
      <Nav/>

      {/* Centered welcome section with a large heading */}
      <div className="welcome">
        <h1>Welcome to Part B</h1>
      </div>
    </div>
  );
};
