import clsx from 'clsx'
import React from 'react'
import styles from "./Input.module.css"

function Input({ type, title, className, ...props }) {
    return (
        <div className={styles.inputContainer}>
            <label className={styles.title}>{title}</label>
            <input type={type} className={clsx(styles.input, className)} {...props} />
        </div>
    )
}

export default Input