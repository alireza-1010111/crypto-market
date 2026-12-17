import { BsArrowLeftCircle, BsArrowRightCircle } from "react-icons/bs";

import styles from "./Pagination.module.css";

function Pagination({ page, setPage }) {
  const pageHandler = (e) => {
    if (e.currentTarget.id === "previous") {
      setPage((p) => p - 1);
    } else if (e.currentTarget.id === "next") {
      setPage((p) => p + 1);
    }
  };

  return (
    <div className={styles.pagination}>
      <button
        className={styles.pageButton}
        id="previous"
        onClick={pageHandler}
        disabled={page === 1}
      >
        <BsArrowLeftCircle />
      </button>
      <span>{page}</span>
      <button className={styles.pageButton} id="next" onClick={pageHandler}>
        <BsArrowRightCircle />
      </button>
    </div>
  );
}

export default Pagination;
