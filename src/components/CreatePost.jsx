

export default function CreatePost(){

    return(
        <div className="flex justify-center mt-5 mb-5 ">
        <div class="bg-white shadow-md rounded-lg p-8 w-full max-w-3xl ">
            <h2 class="text-2xl font-semibold text-gray-800 mb-6">📝 Create a New Post</h2>

            <form>
            <div class="mb-4">
                <label class="block text-gray-700 font-medium mb-2" for="title">Title</label>
                <input type="text" id="title" name="title" placeholder="Enter post title"
                class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            </div>

            <div class="mb-4">
                <label class="block text-gray-700 font-medium mb-2" for="content">Content</label>
                <textarea id="content" name="content" rows="6" placeholder="Write your post here..."
                class="w-full px-4 py-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
            
            <div class="mt-6 text-right">
                <button type="submit"
                class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition duration-200">
                ➕ Create Post
                </button>
            </div>
            </form>
        </div>

    </div>
    )
}