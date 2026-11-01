import type {CSSProperties} from 'react';

type ClipLoaderProps = {
  loading?: boolean;
  color?: string;
  size?: number | string;
  speedMultiplier?: number;
  className?: string;
  'aria-label'?: string;
};

/**
 * Drop-in replacement for react-spinners ClipLoader.
 * Visual match: 2px ring (top/left/right colored, bottom transparent)
 * with rotate+scale clip animation at 0.75s linear.
 */
export function ClipLoader({
  loading = true,
  color = '#000000',
  size = 35,
  speedMultiplier = 1,
  className,
  'aria-label': ariaLabel = 'Loading',
}: ClipLoaderProps) {
  if (!loading) {
    return null;
  }

  const dimension = typeof size === 'number' ? `${size}px` : size;
  const duration = `${0.75 / speedMultiplier}s`;

  const style: CSSProperties = {
    width: dimension,
    height: dimension,
    borderTopColor: color,
    borderLeftColor: color,
    borderRightColor: color,
    borderBottomColor: 'transparent',
    animationDuration: duration,
  };

  return (
    <span
      className={`clip-loader${className ? ` ${className}` : ''}`}
      style={style}
      role="status"
      aria-label={ariaLabel}
    />
  );
}
