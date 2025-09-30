
import styles from "./page.module.css";
import TodoList from "../components/TodoList";

export default function Home() {
  return (
    <div className={styles.page}>
      <TodoList/>
    </div>
  );
}
