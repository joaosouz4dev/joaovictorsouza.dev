import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { Home, MessageSquare } from 'lucide-react';
import Seo from '../../components/seo';
import SiteLayout from '../../components/siteLayout';
import Container from '../../components/ui/Container';
import Button from '../../components/ui/Button';
import GradientText from '../../components/ui/GradientText';
import Spotlight from '../../components/ui/Spotlight';
import NoiseTexture from '../../components/ui/NoiseTexture';
import { useLocalizedPath } from '../../utils/useLocalizedPath';

function GlitchDigit({ char, delay }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      initial={reduce ? false : { opacity: 0, y: 40, filter: 'blur(12px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative inline-block"
    >
      {!reduce && (
        <>
          <motion.span
            aria-hidden
            animate={{ x: [-2, 2, 0, -1, 0], opacity: [0.6, 0.4, 0.7, 0.5, 0.6] }}
            transition={{ duration: 3, ease: 'easeInOut' }}
            className="absolute inset-0 text-fuchsia-500/70 mix-blend-screen"
          >
            {char}
          </motion.span>
          <motion.span
            aria-hidden
            animate={{ x: [2, -2, 0, 1, 0], opacity: [0.6, 0.4, 0.7, 0.5, 0.6] }}
            transition={{ duration: 3, ease: 'easeInOut', delay: 0.1 }}
            className="absolute inset-0 text-cyan-400/70 mix-blend-screen"
          >
            {char}
          </motion.span>
        </>
      )}
      <span className="relative">{char}</span>
    </motion.span>
  );
}

export default function NotFound() {
  const { t } = useTranslation();
  const path = useLocalizedPath();
  const reduce = useReducedMotion();
  return (
    <SiteLayout>
      <Seo
        title={t('notFound.seoTitle')}
        description={t('notFound.seoDescription')}
        canonical="/404"
        robots="noindex,follow"
      />
      <section className="relative isolate flex min-h-[72svh] items-center justify-center overflow-hidden py-32">
        <Spotlight fill="rgba(217,70,239,0.3)" />
        <NoiseTexture />
        <Container size="default" className="relative text-center">
          <p className="font-mono text-eyebrow uppercase text-muted-foreground mb-6">
            {t('notFound.eyebrow')}
          </p>
          <h1 className="font-display font-medium leading-[0.9] tracking-tight text-[clamp(7rem,22vw,18rem)]">
            <GradientText>
              {Array.from('404').map((c, i) => (
                <GlitchDigit key={i} char={c} delay={i * 0.12} />
              ))}
            </GradientText>
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground text-balance max-w-xl mx-auto"
          >
            {t('notFound.description')}
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Button to="/" size="lg" leftIcon={<Home size={18} />}>
              {t('notFound.backHome')}
            </Button>
            <Button to={path('contact')} variant="outline" size="lg" leftIcon={<MessageSquare size={18} />}>
              {t('notFound.contact')}
            </Button>
          </motion.div>
        </Container>
      </section>
    </SiteLayout>
  );
}
