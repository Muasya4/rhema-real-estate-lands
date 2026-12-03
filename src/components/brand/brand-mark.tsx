import Image from "next/image";

export function BrandMark({ className }: { className: string }) {
  return (
    <Image
      alt=""
      className={className}
      height={238}
      src="/rhema-logo.png"
      width={301}
    />
  );
}
