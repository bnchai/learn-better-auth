import { nanoid } from 'nanoid';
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

export const getBrowserNameByUA = (userAgent?: UAParser.IResult | null) => {
  if (!userAgent) return 'Unknown Device';

  const browserName = userAgent.browser.name;
  const osName = userAgent.os.name;

  if (!browserName && !osName) return 'Unknown Device';
  if (!browserName) return osName;
  if (!osName) return browserName;

  return `${browserName}, ${osName}`;
};

export const createSlug = (
  name: string,
  options?: {
    randomId?: boolean;
  }
) => {
  const { randomId = true } = options ?? {};

  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');

  if (randomId) return `${slug}-${nanoid(10)}`;
  return slug;
};
