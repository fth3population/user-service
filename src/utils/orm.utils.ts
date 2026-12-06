export const containsPattern = (value: string): string => {
  return `%${value.replace(/[\\%_]/g, '\\$&')}%`;
};
