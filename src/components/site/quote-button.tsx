import { Link } from "@tanstack/react-router";

import { Button, type ButtonProps } from "@/components/ui/button";

type Props = Pick<ButtonProps, "variant" | "size" | "className"> & { onClick?: () => void };

export function QuoteButton({ onClick, ...buttonProps }: Props) {
  return (
    <Button asChild {...buttonProps}>
      <Link to="/contact" {...(onClick ? { onClick } : {})}>
        Request a Quote
      </Link>
    </Button>
  );
}
