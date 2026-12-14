import type { ComponentProps } from "react";
import { BiDownload } from "react-icons/bi";

import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";

type DownloadCVButtonProps = Pick<ComponentProps<typeof Button>, "variant" | "size" | "className"> & {
  onClick?: () => void;
};

export function DownloadCVButton({
  variant = "soft",
  size = "lg",
  className,
  onClick,
}: DownloadCVButtonProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={SITE_CONFIG.cvPath} download onClick={onClick}>
        Download CV
        <BiDownload aria-hidden="true" />
      </a>
    </Button>
  );
}
