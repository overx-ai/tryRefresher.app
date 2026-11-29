// `astro build` does not type-check, so a locale missing a string would render blank.
// This compares a locale's strings against the English reference and fails the build instead.
// Arrays may differ in length (native copy can ask one more question); each entry must match ref[0].
export const assertSameShape = (ref: unknown, value: unknown, where: string): void => {
  if (typeof value !== typeof ref || Array.isArray(value) !== Array.isArray(ref)) {
    throw new Error(`Locale strings: ${where} is ${value === undefined ? 'missing' : 'the wrong type'}`);
  }
  if (typeof ref === 'string' && ref !== '' && value === '') throw new Error(`Locale strings: ${where} is empty`);
  if (Array.isArray(ref) && Array.isArray(value)) {
    if (value.length === 0 && ref.length > 0) throw new Error(`Locale strings: ${where} is empty`);
    value.forEach((v, i) => assertSameShape(ref[0], v, `${where}[${i}]`));
  } else if (ref && typeof ref === 'object') {
    for (const key of Object.keys(ref)) {
      assertSameShape((ref as Record<string, unknown>)[key], (value as Record<string, unknown>)[key], `${where}.${key}`);
    }
  }
};
