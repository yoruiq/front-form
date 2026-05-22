import Button from "../ui/button/Button";
import Form from "../form/Form";
import styles from "./Register.module.scss";

import { observer } from "mobx-react-lite";
import UserStore from "../../store/UserStore";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = async () => {
    const succuss = await UserStore.register();

    if (succuss) {
      navigate("login");
    }
  };

  return (
    <div className={styles["wrapper"]}>
      <div className="app-title">Create Account</div>

      <Form />

      <div className={styles["buttons"]}>
        <Button children="Create Account" onClick={handleRegister} />
        <Button children="Continue with Google" />

        <div className="app-logIn">
          Already Have An Account? <span>Log in</span>
        </div>
      </div>
    </div>
  );
};

export default observer(Register);
