
export default function Footer(){

    return(

        <footer class="bg-gray-900 text-white py-8">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
                
                <div class="text-xl font-bold">📝 BlogSphere</div>

                <div class="space-x-6">
                <a href="#" class="hover:text-gray-400">Home</a>
                <a href="#" class="hover:text-gray-400">About</a>
                <a href="#" class="hover:text-gray-400">Contact</a>
                </div>

                <div class="space-x-4 text-xl">
                <a href="#" class="hover:text-blue-500"><i class="fab fa-facebook"></i></a>
                <a href="#" class="hover:text-pink-500"><i class="fab fa-instagram"></i></a>
                <a href="#" class="hover:text-blue-400"><i class="fab fa-twitter"></i></a>
                <a href="#" class="hover:text-red-600"><i class="fab fa-youtube"></i></a>
                </div>
            </div>

            <div class="mt-6 text-center text-gray-400 text-sm">
                © 2025 BlogSphere. All rights reserved.
            </div>
            </div>
        </footer>
    )
}