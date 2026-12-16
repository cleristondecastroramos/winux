import Image from "next/image";

/** Logo original da Winux Tecnologia (recorte oval com fundo transparente). */
export function Logo({
  className = "",
  size = "md",
  priority = false,
}: {
  className?: string;
  size?: "md" | "lg";
  priority?: boolean;
}) {
  const h = size === "lg" ? "h-20" : "h-14";
  return (
    <Image
      src="/images/logo-winux.png"
      alt="Winux Tecnologia"
      width={880}
      height={507}
      priority={priority}
      quality={60}
      sizes={size === "lg" ? "140px" : "100px"}
      className={`${h} w-auto ${className}`}
    />
  );
}
