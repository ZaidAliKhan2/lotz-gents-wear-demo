import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function assetPath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!basePath || !path.startsWith("/") || path.startsWith("//")) return path;

  const [pathname] = path.split(/[?#]/, 1);
  if (pathname === basePath || pathname.startsWith(`${basePath}/`)) return path;

  return `${basePath}${path}`;
}
