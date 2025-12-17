import { IconType } from 'react-icons/lib';
import { SiDiscord, SiGithub } from 'react-icons/si';

export const SUPPORT_OAUTH_PROVIDERS = ['github', 'discord'] as const;

export type SupportOAuthProvider = (typeof SUPPORT_OAUTH_PROVIDERS)[number];

export const OAUTH_PROVIDER: Record<
  SupportOAuthProvider,
  {
    name: string;
    Icon: IconType;
    iconColor?: string;
  }
> = {
  github: {
    name: 'Github',
    Icon: SiGithub,
  },
  discord: {
    name: 'Discord',
    Icon: SiDiscord,
    iconColor: '#5865F2',
  },
};
