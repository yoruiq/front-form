import { makeAutoObservable } from "mobx";
import { registerUser } from "../services/api/register";
import type { AxiosError } from "axios";

class UserStore {
  emailValue = "";
  passwordValue = "";
  nameValue = "";
  registerErrors: string[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  setEmailValue = (value: string) => {
    this.emailValue = value;
  };

  setPasswordValue = (value: string) => {
    this.passwordValue = value;
  };

  setNameValue = (value: string) => {
    this.nameValue = value;
  };

  register = async (): Promise<boolean> => {
    this.registerErrors = [];
    try {
      await registerUser(this.emailValue, this.passwordValue, this.nameValue);
      return true;
    } catch (error) {
      const axiosError = error as AxiosError;

      console.log("📦 DATA:", axiosError.response?.data);

      return false;
    }
  };
}

export default new UserStore();
