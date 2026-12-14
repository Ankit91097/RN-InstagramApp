import { moderateScaleSize, scaleModerate } from '../utils/responsive';

const FONT_SIZE = {
  s: scaleModerate(10),
  xs: scaleModerate(12),
  sm: scaleModerate(14),
  md: scaleModerate(16),
  lg: scaleModerate(18),
  xl: scaleModerate(20),
  xxl: scaleModerate(24),
  xxxl: scaleModerate(35),
};

const FONT_WEIGHT = {
  regular: '400',
  medium: '600',
  semiBold: '700',
  bold: '900',
};

const TYPOGRAPHY = {
  h1: {
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.medium,
  },
  h2: {
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
  },
  h4: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.semiBold,
  },
  h5: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
  },
  h6: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semiBold,
  },
  h7: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.semiBold,
  },
  paragraph: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.medium,
  },
  h8: {
    fontSize: FONT_SIZE.s,
    fontWeight: FONT_WEIGHT.regular,
  },
};

export { FONT_SIZE, FONT_WEIGHT };
export default TYPOGRAPHY;
