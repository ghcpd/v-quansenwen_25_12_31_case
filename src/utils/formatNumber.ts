export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
};

export const formatCount = (num: number, singular: string, plural?: string): string => {
  const pluralForm = plural || `${singular}s`;
  return `${formatNumber(num)} ${num === 1 ? singular : pluralForm}`;
};
