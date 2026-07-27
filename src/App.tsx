import AppRoutes from "./Routes/AppRoutes";
import { GoogleOAuthProvider } from "@react-oauth/google";

export default function App() {
  return (
    <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
      <AppRoutes />
    </GoogleOAuthProvider>
  );
}