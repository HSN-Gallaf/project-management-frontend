import styles from "./Loading.module.css";

function Loading({ text = "Loading..." }) {
  return (
    <div className={styles.loading}>
      <span className={styles.spinner}></span>
      <p>{text}</p>
    </div>
  );
}

export default Loading;
