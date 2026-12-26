// File: src/components/container/Container.jsx
// keeps content in the middle with a fixed maximum width
function Container({ children }) {
    return <div className="w-full max-w-7xl mx-auto px-4">{children}</div>;
}

export default Container;
