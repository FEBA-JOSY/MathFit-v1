import React from 'react';
import {
  Box,
  Grid3x3,
  Hash,
  Percent,
  Square,
  Zap,
} from 'lucide-react';
import { CategoryId } from '../types';

interface CategoryIconProps {
  category: CategoryId;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ category, className = 'w-5 h-5' }) => {
  switch (category) {
    case 'tables':
      return <Grid3x3 className={className} />;
    case 'squares':
      return <Square className={className} />;
    case 'cubes':
      return <Box className={className} />;
    case 'powers':
      return <Zap className={className} />;
    case 'primes':
      return <Hash className={className} />;
    case 'fractions':
      return <Percent className={className} />;
  }
};
