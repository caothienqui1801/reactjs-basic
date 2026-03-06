import styles from "../styles/auth-shell.module.css";

type AuthFieldProps = {
  id: string;
  label: string;
  name?: string;
  type?: "text" | "email" | "password";
  placeholder: string;
};

export function AuthField({
  id,
  label,
  name,
  type = "text",
  placeholder,
}: AuthFieldProps) {
  return (
    <label className={styles.field} htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        name={name ?? id}
        type={type}
        placeholder={placeholder}
        autoComplete="off"
      />
    </label>
  );
}
