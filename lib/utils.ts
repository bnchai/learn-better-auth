import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { UAParser } from 'ua-parser-js';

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

export const getBrowserNameByUA = (userAgent?: UAParser.IResult | null) => {
  if (!userAgent) return 'Unknown Device';

  const browserName = userAgent.browser.name;
  const osName = userAgent.os.name;

  if (!browserName && !osName) return 'Unknown Device';
  if (!browserName) return osName;
  if (!osName) return browserName;

  return `${browserName}, ${osName}`;
};
