import styles from './Header.module.css'

const Header = (props) => {
  return (
    <div className={styles.Container}>
      {props.children}
    </div>
  )
}

export default Header
