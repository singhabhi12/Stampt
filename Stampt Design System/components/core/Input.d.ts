export interface InputProps {
  /** Visible label above the field */
  label?: string;
  /** Helper text below the field */
  hint?: string;
  /** Error message — replaces hint, colors border terracotta */
  error?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url';
  disabled?: boolean;
  /** HTML id — auto-generated if omitted */
  id?: string;
}
