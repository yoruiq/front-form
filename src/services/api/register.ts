import axios from "axios";

const API = "http://localhost:3000";

interface RegisterUser {
  email: string;
  password: string;
  name: string;
}

export const registerUser = async (
  email: string,
  password: string,
  name: string,
): Promise<RegisterUser> => {
  try {
    const response = await axios.post(`${API}/user/register`, {
      email: email,
      password: password,
      name: name,
    });
    return response.data;
  } catch (error) {
    console.error("Ошибка регистрации:", error);
    throw error; // сохраняем исходный тип (AxiosError)
  }
};
