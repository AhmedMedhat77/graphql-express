export interface IRegisterDto {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  password: string;
}

export interface ILoginDto {
  email?: string;
  phone?: string;
  password: string;
}
