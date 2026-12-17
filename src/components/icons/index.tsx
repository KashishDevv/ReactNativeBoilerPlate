import React from 'react';
import {
  Home,
  Settings,
  Search,
  User,
  Users,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  Monitor,
  WifiOff,
  RefreshCw,
  LogOut,
  X,
  Check,
  AlertTriangle,
  MoreHorizontal,
  Eye,
  EyeOff,
  Mail,
  Phone,
  CircleCheck,
  type LucideProps,
} from 'lucide-react-native';
import { iconDefaults } from './iconDefaults';
import { useTheme } from '@/design-system';

type IconProps = LucideProps & { size?: number };

function withDefaults(Icon: React.ComponentType<LucideProps>) {
  return function ThemedIcon({ size = iconDefaults.size, color, ...rest }: IconProps) {
    const theme = useTheme();
    return (
      <Icon
        size={size}
        color={color ?? theme.colors.text}
        strokeWidth={iconDefaults.strokeWidth}
        {...rest}
      />
    );
  };
}

export const Icons = {
  Home: withDefaults(Home),
  Settings: withDefaults(Settings),
  Search: withDefaults(Search),
  User: withDefaults(User),
  Users: withDefaults(Users),
  ChevronLeft: withDefaults(ChevronLeft),
  ChevronRight: withDefaults(ChevronRight),
  Moon: withDefaults(Moon),
  Sun: withDefaults(Sun),
  Monitor: withDefaults(Monitor),
  WifiOff: withDefaults(WifiOff),
  RefreshCw: withDefaults(RefreshCw),
  LogOut: withDefaults(LogOut),
  X: withDefaults(X),
  Check: withDefaults(Check),
  AlertTriangle: withDefaults(AlertTriangle),
  MoreHorizontal: withDefaults(MoreHorizontal),
  Eye: withDefaults(Eye),
  EyeOff: withDefaults(EyeOff),
  Mail: withDefaults(Mail),
  Phone: withDefaults(Phone),
  CircleCheck: withDefaults(CircleCheck),
};

export { iconDefaults };
