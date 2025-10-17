import bcrypt from "bcrypt";

export const hashPassword = (password: string, saltRounds = 10) => {
  return bcrypt.hash(password, saltRounds);
};

export const comparePassword = (password: string, hashedPassword: string) => {
  return bcrypt.compare(password, hashedPassword);
};

// Phone number is a string of numbers and spaces
export const hashPhoneNumber = (phoneNumber: string, saltRounds = 10) => {
  return bcrypt.hash(phoneNumber.replace(/\s+/g, ""), saltRounds);
};

export const comparePhoneNumber = (phoneNumber: string, hashedPhoneNumber: string) => {
  return bcrypt.compare(phoneNumber.replace(/\s+/g, ""), hashedPhoneNumber);
};