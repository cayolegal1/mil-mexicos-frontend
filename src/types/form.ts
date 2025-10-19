// Form related types
export interface FormFieldProps {
  error?: boolean;
  errorText?: string;
  defaultValue?: string;
  value?: string;
  type?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  icon?: React.ReactNode;
  label?: string;
  required?: boolean;
  [key: string]: any;
}

export interface CustomSelectProps {
  selected?: any;
  list: any[];
  compareKey?: string;
  styleType?: string;
  onChange?: (item: any) => void;
}
