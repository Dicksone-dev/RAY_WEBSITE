import React from 'react';
import {
  Award,
  Briefcase,
  Camera,
  Film,
  Globe,
  Hash,
  MessageCircle,
  MessagesSquare,
  Music2,
  PlayCircle,
  Send,
  Share2,
  Store,
  TrendingUp,
} from 'lucide-react';
import { PackageItem, ServiceItem } from '../types';

export const ServiceIcon: React.FC<{
  iconKey: ServiceItem['iconKey'];
  className?: string;
}> = ({ iconKey, className = 'w-5 h-5' }) => {
  switch (iconKey) {
    case 'chat':
      return <MessageCircle className={className} aria-hidden="true" />;
    case 'send':
      return <Send className={className} aria-hidden="true" />;
    case 'music':
      return <Music2 className={className} aria-hidden="true" />;
    case 'camera':
      return <Camera className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'play':
      return <PlayCircle className={className} aria-hidden="true" />;
    case 'hash':
      return <Hash className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'forum':
      return <MessagesSquare className={className} aria-hidden="true" />;
    case 'store':
      return <Store className={className} aria-hidden="true" />;
    case 'film':
      return <Film className={className} aria-hidden="true" />;
    case 'briefcase':
    default:
      return <Briefcase className={className} aria-hidden="true" />;
  }
};

export const PackageIcon: React.FC<{
  iconKey: PackageItem['iconKey'];
  className?: string;
}> = ({ iconKey, className = 'w-5 h-5' }) => {
  switch (iconKey) {
    case 'share':
      return <Share2 className={className} aria-hidden="true" />;
    case 'chat':
      return <MessageCircle className={className} aria-hidden="true" />;
    case 'send':
      return <Send className={className} aria-hidden="true" />;
    case 'music':
      return <Music2 className={className} aria-hidden="true" />;
    case 'award':
    default:
      return <Award className={className} aria-hidden="true" />;
  }
};
