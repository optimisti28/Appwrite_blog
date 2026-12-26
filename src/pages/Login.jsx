// File: src/pages/Login.jsx
import { Login as LoginForm } from "../components";

// the page only adds space around the form
function Login() {
    return (
        <div className="py-8">
            <LoginForm />
        </div>
    );
}

export default Login;
