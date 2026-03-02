import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <div className={styles.hero}>
          <div className={styles.texthero}>
               <h1>Stories and interviews</h1>
      <p>
        Subscribe to learn about new product features, the latest in technology,<br></br>
        solutions, and updates.
      </p>
     </div>
      <div className={styles.inputemail}>
        <input type="email" placeholder="Enter your email" />
        <button>Subscribe</button>
      </div>
    </div>
  );
};

export default Hero;
