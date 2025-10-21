import { Link } from 'react-router-dom';

export default function App() {
    const posts = [
        { id: 1, title: 'Welcome to WireFrontNews', excerpt: 'Your source for the latest tech and innovation news...', date: '2025-10-20' },
        { id: 2, title: 'The Future of AI', excerpt: 'Exploring advancements in artificial intelligence...', date: '2025-10-19' },
    ];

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
            <main className="container mx-auto p-6">
                <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Latest Posts</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map(post => (
                        <Link
                            to={`/post/${post.id}`}
                            key={post.id}
                            className="group p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <h3 className="text-2xl font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors duration-200">{post.title}</h3>
                            <p className="text-gray-600 mt-2 line-clamp-2">{post.excerpt}</p>
                            <p className="text-sm text-gray-400 mt-4">{post.date}</p>
                        </Link>
                    ))}
                </div>
            </main>
            <footer className="bg-gray-900 text-white p-6 text-center">
                <p className="text-sm">&copy; 2025 WireFrontNews. All rights reserved.</p>
            </footer>
        </div>
    );
}