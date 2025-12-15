import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getShortName(name: string) {
  return name
    .split(/\s+/)
    .filter((v) => v.length > 0)
    .map((v) => v[0].toUpperCase())
    .join('')
    .slice(0, 2);
}
