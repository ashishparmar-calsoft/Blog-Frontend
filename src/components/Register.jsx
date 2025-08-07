export default function Register(){
    return (
        <div className="flex justify-center mt-7 mb-7">
     <div class="w-full max-w-md bg-white p-8 rounded-lg shadow-md  mt-5 mb-5">
            <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">Register Your Account</h2>
            
            <form class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" placeholder="John Doeo" required
                    class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" placeholder="you@example.com" required
                    class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input type="password" placeholder="••••••••" required
                    class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>


            <div>
                <button type="submit"
                        class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Register
                </button>
            </div>

            <p class="text-sm text-center text-gray-600 mt-4">
                If already have an account?
                <a href="/login" class="text-blue-600 hover:underline">Login</a>
            </p>
            </form>
  </div>
  </div>
  )
}