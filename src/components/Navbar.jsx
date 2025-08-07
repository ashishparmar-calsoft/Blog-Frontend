

export default function Navbar(){

    return(
    <>
        <nav className="bg-emerald-700 text-white shadow-md px-4 py-3">
            <div className="max-w-7xl mx-auto flex justify-between items-center">

                <div className="text-2xl font-bold">
                    <a href="Home">Blog</a>
                </div>

                <div className="hidden md:flex space-x-6 items-center">
                    <a href="/" className="hover:text-yellow-400 transition">Home</a>
                    <a href="/post" className="hover:text-yellow-400 transition">Create-Post</a>
                    <a href="/mypost" className="hover:text-yellow-400 transition">My Post</a>
                    <a href="/fullpost" className="hover:text-yellow-400 transition">Contact-us</a>
                </div>

                <div className="md-flex space-x-3">
                    <a href="/login" className="px-4 py-1 rounded bg-white text-emerald-700 font-semibold hover:bg-gray-200">Login</a>
                    <a href="/register" className="px-4 py-1 rounded bg-yellow-400 text-black font-semibold hover:bg-yellow-300">Register</a>
                </div>

                
            </div>
        </nav>
    </>
    )
}

