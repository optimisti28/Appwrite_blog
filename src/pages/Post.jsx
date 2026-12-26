// File: src/pages/Post.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useSelector } from "react-redux";
import parse from "html-react-parser";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";

function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    // only the writer may see Edit and Delete
    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (!slug) {
            navigate("/");
            return;
        }
        appwriteService.getPost(slug).then((found) => {
            if (found) setPost(found);
            else navigate("/");
        });
    }, [slug, navigate]);

    const deletePost = async () => {
        const done = await appwriteService.deletePost(post.$id);
        if (done) {
            // remove the photo only after the post is gone
            await appwriteService.deleteFile(post.featuredImage);
            navigate("/");
        }
    };

    if (!post) return null;

    return (
        <div className="py-8">
            <Container>
                <img
                    src={appwriteService.getFilePreview(post.featuredImage)}
                    alt={post.title}
                    className="rounded-xl mb-4 mx-auto"
                />
                {isAuthor && (
                    <div className="mb-4">
                        <Link to={`/edit-post/${post.$id}`}>
                            <Button bgColor="bg-green-500" className="mr-3">Edit</Button>
                        </Link>
                        <Button bgColor="bg-red-500" onClick={deletePost}>Delete</Button>
                    </div>
                )}
                <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
                {/* content is saved as HTML, so turn it back into elements */}
                <div>{parse(post.content)}</div>
            </Container>
        </div>
    );
}

export default Post;
