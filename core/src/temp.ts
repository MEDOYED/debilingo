export type TempCoreCheck = { label: string };

export const tempCoreCheck = ({ label }: TempCoreCheck): string => {
  return `core-ok: ${label}`;
};
