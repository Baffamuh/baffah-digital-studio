import { Link } from "@tanstack/react-router";

import { Button, type ButtonProps } from "@/components/ui/button";
import { quoteHref } from "@/lib/site";

type Props = Pick<ButtonProps, "variant" | "size" | "className"> & { onClick?: () => void };

/** Opens WhatsApp or email when published; otherwise goes to the contact section. */
export function QuoteButton({ onClick, ...buttonProps }: Props) {
  const href = quoteHref();

  return (
    <Button asChild {...buttonProps}>
      {href ? (
        <a href={href} onClick={onClick}>
          Request a Quote
        </a>
      ) : (
        <Link to="/" hash="contact" onClick={onClick}>
          Request a Quote
        </Link>
      )}
    </Button>
  );
}
