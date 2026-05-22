import { observer } from "mobx-react-lite";
import UserStore from "../../store/UserStore";

const Login = () => {
  return (
    <div>
      <div>{UserStore.nameValue}</div>;<div>{UserStore.emailValue}</div>
      <div>{UserStore.passwordValue}</div>
    </div>
  );
};

export default observer(Login);
