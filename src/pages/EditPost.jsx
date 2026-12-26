// File: src/pages/EditPost.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import appwriteService from "../appwrite/config";
import { Container, PostForm } from "../components";

function EditPost() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();          // which post, taken from the address
    const navigate = useNavigate();

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((found) => {
                if (found) setPost(found);
            });
        } else {
            navigate("/");
        }
    }, [slug, navigate]);

    // nothing to edit until the post arrives
    return post ? (
        <div className="py-8">
            <Container>
                <PostForm post={post} />
            </Container>
        </div>
    ) : null;
}

export default EditPost;
