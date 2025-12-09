import "./Popup.css";

function Popup({ onClose }) {
  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={onClose}>
          &times;
        </span>

        <h2>Ayyappa Pooja Details</h2>
        <p> <b> DEVI SATYANAND SWAMY</b></p>
        <p><b>Date:</b> 19 December 2025</p>
        <p><b>Time:</b> 10:30 AM onwards</p>
        

        <p>
  <b>Address:</b><br />
  1-7-1046/28, Ramnagar X Rd,<br />
  Musheerabad, Zamistanpur,<br />
  Hyderabad, Telangana 500020<br /><br />

  <a
    href="https://maps.app.goo.gl/gjRvSTHCwkFjz8Jd7"
    target="_blank"
    rel="noopener noreferrer"
    className="map-link"
  >
    Open in Google Maps
  </a>
</p>


        <p>With heartfelt joy, we invite you and your family to join us in celebrating this sacred occasion. Let us come together to seek blessings, share devotion, and create beautiful memories 🙏</p>
      </div>
    </div>
  );
}

export default Popup;
