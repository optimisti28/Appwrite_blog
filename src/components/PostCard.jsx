// File: src/components/PostCard.jsx
import appwriteService from "../appwrite/config";
import { Link } from "react-router";

function PostCard({ $id, title, featuredImage }) {
    return (
        // whole card is clickable, so Link is outside
        <Link to={`/post/${$id}`}>
            <div className="w-full bg-gray-100 rounded-xl p-4">
                <div className="w-full flex justify-center mb-4">
                    {/* we store only the image ID, so ask for its address */}
                    <img
                        src={appwriteService.getFilePreview(featuredImage)}
                        alt={title}
                        className="rounded-xl w-full h-48 object-cover"
                    />
                </div>
                <h2 className="text-xl font-bold">{title}</h2>
            </div>
        </Link>
    );
}

export default PostCard;
