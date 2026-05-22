import Input from "../ui/Input/Input";
import styles from "./Form.module.scss";

import { observer } from "mobx-react-lite";
import UserStore from "../../store/UserStore";

const Form = () => {
  return (
    <div className={styles["form"]}>
      {UserStore.registerErrors}
      <Input
        label="name"
        value={UserStore.nameValue}
        onChange={(e) => UserStore.setNameValue(e.target.value)}
      />
      <Input
        label="email"
        value={UserStore.emailValue}
        onChange={(e) => UserStore.setEmailValue(e.target.value)}
      />
      <Input
        label="password"
        value={UserStore.passwordValue}
        onChange={(e) => UserStore.setPasswordValue(e.target.value)}
      />
    </div>
  );
};

export default observer(Form);
