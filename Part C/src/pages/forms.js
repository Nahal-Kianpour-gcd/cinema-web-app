// Import the navigation bar component
import { Nav } from "../components/global-comps.js";

// Import the appliance registration form component
import { ApplianceForm } from '../components/form-comps';

// The default export for the HomePage component
export default function HomePage() {
  return (
    <div>
      {/* Render the top navigation bar */}
      <Nav />

      {/* Render the house appliance inventory form */}
      <ApplianceForm />
    </div>
  );
}
