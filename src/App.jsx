/* Centered elements
-header with my image
-maincontent section
    -h1 element
     -h4 element
      -h5 element
- 2 flexed buttons

 -h2 About
 -paragraph

 -h2 Interests
 -paragraph

-footer
icons

COMPOENTS:
header
buttons
main
footer

*/

import Header from "./components/header";
import Buttons from "./components/buttons";
import Main from "./components/main-content";
import Footer from "./components/footer";
import "./App.css";

function App() {
  return (
    <>
      <div className="wrapper">
        <div className="container">
          <Header />
          <Buttons />
          <Main />
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
