import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface SpotlightCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  variant?: 'white' | 'stone';
  noPadding?: boolean;
}

/**
 * Clean Apple-inspired daylight Bento card surface.
 * Translucent frosted paper over the subtle background canvas with crisp 1px border.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  variant = 'white',
  noPadding = false,
  onClick,
  ...rest
}) => {
  const surfaceClass =
    variant === 'stone'
      ? 'bg-[#EFECE6]/93 border-black/[0.06] shadow-[0_4px_20px_rgba(0,0,0,0.03)]'
      : 'bg-white/92 border-black/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.04)]';

  return (
    <motion.div
      onClick={onClick}
      className={[
        'relative overflow-hidden rounded-[28px] border backdrop-blur-xl transition-all duration-300',
        surfaceClass,
        onClick
          ? 'cursor-pointer hover:-translate-y-0.5 hover:border-black/[0.12] hover:shadow-[0_16px_40px_rgba(0,0,0,0.07)]'
          : '',
        noPadding ? '' : 'p-6 sm:p-7',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
