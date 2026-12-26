// File: src/pages/AllPosts.jsx
import { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import { Container, PostCard } from "../components";

function AllPosts() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        // video passes [] which also shows inactive posts, so we pass nothing
        appwriteService.getPosts().then((res) => {
            if (res) setPosts(res.documents);
        });
    }, []);

    return (
        <div className="w-full py-8">
            <Container>
                <div className="flex flex-wrap">
                    {posts.map((post) => (
                        <div key={post.$id} className="p-2 w-1/4">
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    );
}

export default AllPosts;
