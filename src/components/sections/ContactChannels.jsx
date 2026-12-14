import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Mail, MessagesSquare } from 'lucide-react';
import { LinkedIn } from '../ui/SocialIcons';
import Card from '../ui/Card';
import { RevealGroup, RevealItem } from '../ui/RevealOnScroll';

const channels = [
  { id: 'email', Icon: Mail, value: 'web@joaovictorsouza.dev', href: 'mailto:web@joaovictorsouza.dev' },
  {
    id: 'linkedin',
    Icon: LinkedIn,
    value: '@joaosouz4dev',
    href: 'https://www.linkedin.com/in/joaosouz4dev/',
  },
  { id: 'whatsapp', Icon: MessagesSquare, value: '+55 31 9 9858-7817', href: 'https://wa.me/5531998587817' },
];

export default function ContactChannels() {
  const { t } = useTranslation();
  return (
    <RevealGroup className="grid gap-3 lg:grid-cols-3 lg:gap-5" stagger={0.08}>
      {channels.map(({ id, Icon, value, href }) => (
        <RevealItem key={id}>
          <a
            href={href}
            className="group block h-full rounded-2xl text-left"
            target={id === 'email' ? undefined : '_blank'}
            rel="noopener noreferrer"
          >
            <Card spotlight interactive className="flex h-full items-center gap-3 p-4 sm:p-6">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface">
                <Icon size={19} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">{t(`contactPage.${id}Title`)}</span>
                <span className="font-medium tracking-tight [overflow-wrap:anywhere]">{value}</span>
              </span>
              <ArrowUpRight
                aria-hidden
                size={17}
                className="ml-auto shrink-0 text-muted-foreground group-hover:text-foreground"
              />
            </Card>
          </a>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
