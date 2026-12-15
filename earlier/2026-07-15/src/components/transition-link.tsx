"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

export function TransitionLink({
  href,
  onClick,
  ...props
}: TransitionLinkProps) {
  const router = useRouter();

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    const modified =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const transitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => void;
    };
    if (
      event.defaultPrevented ||
      modified ||
      event.button !== 0 ||
      props.target === "_blank" ||
      href.startsWith("#") ||
      !transitionDocument.startViewTransition
    )
      return;

    event.preventDefault();
    transitionDocument.startViewTransition(() => router.push(href));
  }

  return <Link href={href} onClick={navigate} {...props} />;
}
