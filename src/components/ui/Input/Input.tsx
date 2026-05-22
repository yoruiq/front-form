import styles from "./Input.module.scss";

interface InputProps {
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Input({ label, value, onChange }: InputProps) {
  return (
    <label htmlFor="email" className={styles["input-label"]}>
      {label}
      <div className={`${styles["input-wrapper"]}`}>
        <input
          type="text"
          className={`${styles["input"]}`}
          value={value}
          onChange={onChange}
        />
      </div>
    </label>
  );
}
