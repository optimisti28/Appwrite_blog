// File: src/pages/AddPost.jsx
import { Container, PostForm } from "../components";

// no post is given, so the form starts empty
function AddPost() {
    return (
        <div className="py-8">
            <Container>
                <PostForm />
            </Container>
        </div>
    );
}

export default AddPost;
