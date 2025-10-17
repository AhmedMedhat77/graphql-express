import { hashPassword, hashPhoneNumber } from "../../../utils/hashPassword";
import type { ILoginDto, IRegisterDto } from "../auth.dto";
import { AuthEntity } from "../entity/index";

export const AuthFactory = {
  register: async (registerDTO: IRegisterDto) => {
    const authEntity = new AuthEntity();
    authEntity.firstName = registerDTO.firstName;
    authEntity.lastName = registerDTO.lastName;
    authEntity.email = registerDTO.email || "";
    authEntity.phone = registerDTO.phone ? await hashPhoneNumber(registerDTO.phone) : "";
    authEntity.password = await hashPassword(registerDTO.password);
    return authEntity;
  },
  login: async (loginDTO: ILoginDto) => {
    const authEntity = new AuthEntity();
    authEntity.email = loginDTO.email || "";
    authEntity.phone = loginDTO.phone || "";
    authEntity.password = loginDTO.password;
    return authEntity;
  },
};
