import Svg from 'react-native-svg';
import { ICONS, type IconName } from '@/lib/icons';

export type { IconName };

export interface IconProps {
  name: IconName;
  size?: number;
  /** Stroke width. Default 1.75 to match Bricolage Grotesque's stroke contrast. */
  sw?: number;
  /** Stroke colour. RN doesn't honour `currentColor` outside SVG, so pass explicitly. */
  color?: string;
}

export function Icon({ name, size = 20, sw = 1.75, color = '#0E0E0C' }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name]}
    </Svg>
  );
}
