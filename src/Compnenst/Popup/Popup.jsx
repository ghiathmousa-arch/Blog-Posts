import "./Popup.css";

const Popup = ({ onClose,onOpenSingUp }) => {
  return (
    <div className="overlay">
      <div className="modal">
        <h2>Sign In</h2>
        <p className="subTitle">Enter your email and password to sign in !</p>

        <input type="email" placeholder="Enter your email" />
        <input type="password" placeholder="Enter your password" />
        <button className="sing-in" >Sing In</button>
        <p className="signup-text">Don't have an account?<a  onClick={onOpenSingUp}>Sign up</a></p>
        <span className="close" onClick={onClose}>
          ×
        </span>
      </div>
    </div>
  );
};

export default Popup;
