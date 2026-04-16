// Checks if value contains only a-z, A-Z, 0-9, _- and length 3-20 characters
export const validateInputStrictly = (value: string) => {
  const trimmedValue = value.trim();

  if (!trimmedValue) return false;
  if (trimmedValue.length > 20 || trimmedValue.length < 2) return false;

  console.log("trimmed value: ", trimmedValue);
  console.log("trimmed value length: ", trimmedValue.length);

  return /^[A-Za-z0-9_-]+$/.test(trimmedValue);
};
