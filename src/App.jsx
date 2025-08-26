import { useState, useEffect } from "react";
import styles from "./app.module.css";
import "./App.css";
import { ControlPanel } from "./components";

function App() {
    const [todos, setTodos] = useState([]);
    console.log(todos);

    useEffect(() => {
        fetch("http://localhost:3003/todos")
            .then((response) => response.json())
            .then((json) => setTodos(json));
    }, []);

    return (
        <div className={styles.app}>
            <ControlPanel />
            {todos.map(({ id, title, completed }) => {
                <div key={id}>
                    <input type="checkbox" checked={completed} />
                    <h2>{title}</h2>
                </div>;
            })}
        </div>
    );
}

export default App;
