import React from 'react';
import { useTranslation } from 'react-i18next';
import { GitHub, LinkedIn, Instagram, Facebook, YouTube } from '../ui/SocialIcons';
import Button from '../ui/Button';
import { SOCIAL_LINKS } from '../../config/site';

const ICONS = { instagram: Instagram, facebook: Facebook, youtube: YouTube, linkedin: LinkedIn, github: GitHub };
const NAMES = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
  github: 'GitHub',
};

// Botoes das redes oficiais. O texto visivel e o nome da rede; o aria-label
// diz de quem e o perfil.
export default function SocialButtons({ size = 'md', className = '', buttonClassName = '' }) {
  const { t } = useTranslation();
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {SOCIAL_LINKS.map(({ key, href }) => {
        const Icon = ICONS[key];
        return (
          <Button
            key={key}
            href={href}
            variant="outline"
            size={size}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(`layout.social.${key}`)}
            leftIcon={<Icon size={size === 'lg' ? 20 : 16} />}
            className={buttonClassName}
          >
            {NAMES[key]}
          </Button>
        );
      })}
    </div>
  );
}
