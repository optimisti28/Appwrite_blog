import { Link } from "react-router";
import Logo from "../Logo";

function Footer() {
    return (
        <footer className="py-8 bg-gray-400 border-t border-black">
            {/* same width as the header, so they line up */}
            <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
                <Logo />
                <Link to="/" className="hover:underline">Home</Link>
                <p>&copy; MegaBlog</p>
            </div>
        </footer>
    );
}

export default Footer;