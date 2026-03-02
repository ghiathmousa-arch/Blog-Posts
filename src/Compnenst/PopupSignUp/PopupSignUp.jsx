import "./PopupSignUp.css";

const PopupSignUp = ({ onClose, onOpenPopup }) => {
  return (
    <div>
      <div className="overlay">
        <div className="modal">
          <h2>Sign Up</h2>
          <p className="subTitle">Enter your email and password to sign in !</p>

          <input type="text" placeholder="Enter your username" />
          <input type="email" placeholder="Enter your email" />
          <input type="password" placeholder="Enter your password" />
          <button className="sing-in">Sing Up</button>
          <p className="signup-text">
            Have an account?
            <a onClick={onOpenPopup}>log in</a>
          </p>
          <span className="close" onClick={onClose}>
            ×
          </span>
        </div>
      </div>
    </div>
  );
};

export default PopupSignUp;
