import { PrimaryButtonProps } from "@/lib/types/ui";
import BaseButton from "./BaseButton";
import { cn } from "@/src/lib/utils";

export default function PrimaryButton({
  value,
  className,
  ...props
}: PrimaryButtonProps) {
  return (
    <BaseButton
      className={cn(
        "p-2 bg-primary-button text-primary-button-text",
        className
      )}
      {...props}
    >
      {value}
    </BaseButton>
  );
}