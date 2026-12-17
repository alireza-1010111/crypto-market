import { Link } from "react-router-dom";
import styles from "./Layout.module.css";
import { FaHome } from "react-icons/fa";
import { useEffect, useState } from "react";

import logo from "../../../public/CryptoMarket Bitcoin Growth Logo.png";

function Layout({ children }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header className={styles.header}>
        <div>
          <img src={logo} alt="CryptoMarket" />
          <h1 className={styles.logo}>Crypto Market</h1>
        </div>
        <p>
        {currentTime.toLocaleString("en-US", {
          dateStyle: "full",
          timeStyle: "medium",
        })}
      </p>
        <Link to="/">
          <FaHome />
          Back Home
        </Link>
      </header>
      {children}
      <footer className={styles.footer}>
        <h2>Crypto Market © {new Date().getFullYear()}</h2>
        <img src={logo} alt="CryptoMarket" />
      </footer>
    </>
  );
}

export default Layout;
