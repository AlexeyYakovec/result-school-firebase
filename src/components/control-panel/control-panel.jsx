import { useState } from "react";
import styles from "./control-panel.module.css";

export const ControlPanel = () => {
    const [searchPhrase, setSearchPhrase] = useState("");
    const [isSortingEnabled, setIsSortingEnabled] = useState(false);

    const onSearchPhraseChange = ({ target }) => {
        setSearchPhrase(target.value);
    };

    const onSortingChange = ({ target }) => {
        setSearchPhrase(target.value);
    };

    const onTodoAdd = () => {
        console.log("Add todo");
    };

    return (
        <div className={styles.controlPanel}>
            <input
                className={styles.search}
                type="text"
                value={searchPhrase}
                onChange={onSearchPhraseChange}
            />
            <input
                className={styles.sortingButton}
                type="checkbox"
                checked={isSortingEnabled}
                onChange={onSortingChange}
            />
            <button className={styles.addButton} onClick={onTodoAdd}>
                ⊹
            </button>
        </div>
    );
};
