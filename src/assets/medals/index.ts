import gold from './gold.png';
import silver from './silver.png';
import bronze from './bronze.png';

export const medalImages = {
  gold,
  silver,
  bronze,
} as const;

export const medalByPosition: Record<1 | 2 | 3, string> = {
  1: gold,
  2: silver,
  3: bronze,
};
