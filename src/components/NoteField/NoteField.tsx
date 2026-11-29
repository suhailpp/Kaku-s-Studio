import styles from './NoteField.module.css';

/** Free-text customisation, styled to match the add-ons panel. */
export function NoteField({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className={styles.panel}>
      <span className={styles.title}>{label}</span>
      <textarea
        className={styles.input}
        rows={2}
        maxLength={300}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
