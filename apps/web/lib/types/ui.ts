import { ButtonHTMLAttributes, ReactNode, MouseEventHandler } from "react";

export interface BaseButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "value"> {
  value?: string | ReactNode;
  children?: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  type?: "submit" | "button" | "reset";
  isLoading?: boolean;
  className?: string;
}

export interface PrimaryButtonProps extends BaseButtonProps {
  value: string | ReactNode;
}



export type PrimaryLoaderProps = {
  containerSize: number;
  iconSize: number;
  fontSize?: number;
  className?: string;
};