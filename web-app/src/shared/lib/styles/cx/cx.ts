type CxParam = string | boolean | undefined | null;

/**
 * Do not use this function. Use `import { cn } from "@uniprint/classnames";` instead
 * @deprecated
 */
export const cx = (...params: CxParam[]) => {
  const readyParams: string[] = [];

  for (const param of params) {
    if (typeof param === "string" && param.trim() !== "") {
      readyParams.push(param.trim());
    }
  }

  const readyClassName = readyParams.join(" ");

  return readyClassName;
};
