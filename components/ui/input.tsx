import { UiTheme } from "@/lib/ui-theme";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  theme?: UiTheme;
};
export function Input({
  className,
  type = "text",
  theme = "light",
  ...props
}: InputProps) {
  return (
    <input
      type={type}
      className={`w-full rounded-md border px-3 py-2 text-sm  m-4 placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-replit-orange/20 ${className}`}
      {...props}
    />
  );
}
