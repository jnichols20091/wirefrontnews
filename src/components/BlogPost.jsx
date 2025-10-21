import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

export default function BlogPost() {
    const { id } = useParams();
    const posts = {
        1: {
            title: 'Welcome to WireFrontNews',
            date: '2025-10-20',
            content: 'Welcome to WireFrontNews, your go-to source for the latest updates in technology, innovation, and more. Stay tuned for insightful articles and breaking news!',
        },
        2: {
            title: 'The Future of AI',
            date: '2025-10-19',
            content: 'Artificial Intelligence is transforming industries worldwide. In this post, we explore the latest advancements and their potential impact on our future.',
        },
    };

    const post = posts[id];

    if (!post) {
        return <div className="container mx-auto p-6 text-center text-gray-800">Post not found</div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 font-sans">
            <header className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white p-6 shadow-lg">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-4xl font-extrabold tracking-tight">WireFrontNews</h1>
                    <nav className="space-x-6">
                        <Link to="/" className="text-lg hover:text-indigo-200 transition-colors duration-200">Home</Link>
                        <Link to="/about" className="text-lg hover:text-indigo-200 transition-colors duration-200">About</Link>
                    </nav>
                </div>
            </header>
            <main className="container mx-auto p-6 max-w-4xl">
                <div className="bg-white rounded-xl shadow-md p-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h2>
                    <p className="text-sm text-gray-400 mb-6">{post.date}</p>
                    <p className="text-gray-700 leading-relaxed">{post.content}</p>
                </div>
            </main>
            <footer className="bg-gray-900 text-white p-6 text-center">
                <p className="text-sm">&copy; 2025 WireFrontNews. All rights reserved.</p>
            </footer>
        </div>
    );
}