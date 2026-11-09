import Image from "next/image"
import type { ReactNode } from "react"

export type Brand = "medscred" | "axentra" | "nuvion" | "ibm" | "amd"

type BrandLogoProps = {
  brand: Brand
  className?: string
}

const IMAGE_BRANDS: Record<string, string> = {
  medscred: "/medscred-logo.png",
  axentra: "/axentra-logo.png",
  nuvion: "/nuvion-logo.png",
}

const TEXT_MARKS: Partial<Record<Brand, ReactNode>> = {
  ibm: (
    <span className="brand-wordmark brand-wordmark--ibm" aria-hidden="true">
      IBM
    </span>
  ),
  amd: (
    <span className="brand-wordmark brand-wordmark--amd" aria-hidden="true">
      AMD
    </span>
  ),
}

export default function BrandLogo({ brand, className = "" }: BrandLogoProps) {
  const imageSrc = IMAGE_BRANDS[brand]

  if (imageSrc) {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        <Image
          src={imageSrc}
          alt={brand}
          width={24}
          height={24}
          className="size-full object-contain"
          unoptimized
        />
      </span>
    )
  }

  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      {TEXT_MARKS[brand]}
    </span>
  )
}
