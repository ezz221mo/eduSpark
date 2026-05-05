import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import styles from "../../assets/css/sign.module.css"
export default function SocialLogin() {
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const idToken = tokenResponse.access_token;

        const res = await axios.post(
          "https://evolve.techcrafter.dev/api/v1/auth/social",
          {
            id_token: idToken,
            role: "Student"
          }
        );

        console.log(res.data);

        localStorage.setItem("access_token", res.data.access_token);
        localStorage.setItem("refresh_token", res.data.refresh_token);

      } catch (err) {
        console.log(err.response?.data);
      }
    },
    onError: () => console.log("Login Failed"),
  });

  return (
    <div style={{ justifyContent: "center" }}>
      <button
        type="button"
        className={`${styles["social-btn"]} ${styles["google"]}`}
        onClick={() => login()}
      >
        <i className={`${styles["fab"]} ${styles["fa-google"]}`}></i>
        تسجيل الدخول بـ Google
      </button>
    </div>
  );
}