// File: src/pages/Signup.jsx
import { Signup as SignupForm } from "../components";

// the page only adds space around the form
function Signup() {
    return (
        <div className="py-8">
            <SignupForm />
        </div>
    );
}

export default Signup;
