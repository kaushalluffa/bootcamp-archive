import { Dispatch, SetStateAction } from "react";

export interface SocialButtonProps {
  icon?: JSX.Element;
  text: string;
  onClick?: () => void;
}
export interface FormInputFields<V> {
  label: string;
  value: V;
  setValue: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    fieldType: string
  ) => void;
  setShowPassword?: Dispatch<SetStateAction<boolean>>;
  type: string;
  icon: JSX.Element;
  tooltipTitle: string;
  showIcon?: JSX.Element;
  showPassword?: boolean;
  formFieldError: boolean;
  setFormFieldError: Dispatch<SetStateAction<boolean>>;
  fieldType: string;
  signupBtnRef?: React.Ref<HTMLButtonElement>;
  loginBtnRef?: React.Ref<HTMLButtonElement>;
}
