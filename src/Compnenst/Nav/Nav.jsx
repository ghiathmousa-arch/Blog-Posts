import styles from "./Nav.module.css";

const Nav = ({onOpenPopup}) => {
  return (
    <div className={styles.Navstyle}>
      <div className={styles.text}>
        <h3>Your Name</h3>
        <p>Home</p>
        <p>About</p>
          </div>
          <button onClick={onOpenPopup}>sing in</button>
    </div>
  );
};

export default Nav;
