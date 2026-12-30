import { NavLink } from "react-router-dom";
import { PATH } from "./Pages";
import styles from "./Header.module.css";

function Header() {
  const getNavLinkStyle = (NavData: { isActive: boolean }) => {
    return NavData.isActive ? `${styles.item} ${styles.active}` : styles.item;
  };

  return (
    <div className={styles.navbar}>
      <NavLink to={PATH.PAGE_1} className={(NavData) => getNavLinkStyle(NavData)}>
        Page 1
      </NavLink>
      <NavLink to={PATH.PAGE_2} className={(NavData) => getNavLinkStyle(NavData)}>
        Page 2
      </NavLink>
      <NavLink to={PATH.PAGE_3} className={(NavData) => getNavLinkStyle(NavData)}>
        Page 3
      </NavLink>
      <span className={`${styles.item} ${styles.menuButton}`}>Menu</span>
    </div>
  );
}

export default Header;
