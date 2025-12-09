import { useState } from "react";
import Popup from "./components/Popup";
import "./App.css";

function App() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="main-container">
      <h1 className="title"> Devi Satyanand Swamy Ayyappa Pooja Invitation</h1>

      <button className="invite-btn" onClick={() => setShowPopup(true)}>
        Click Here
      </button>

      {showPopup && <Popup onClose={() => setShowPopup(false)} />}
    </div>
  );
}

export default App;
