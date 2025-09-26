// This function defines a navigation bar component
export function Nav() {
  return (  
    // Unordered list with class 'nav' for styling
    <ul className="nav">
      {/* Navigation link to the Home page */}
      <li><a href="/">Home</a></li> 

      {/* Navigation link to the Forms page */}
      <li><a href="/forms">Forms</a></li> 
    </ul> 
  );
}
