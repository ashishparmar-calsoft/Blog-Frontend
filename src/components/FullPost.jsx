import { useParams, useNavigate } from 'react-router-dom';

export default function FullPost({ posts }) {
  const { id } = useParams();
  const navigate = useNavigate();
  console.log("Post is : ",posts)
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) return <p className="text-center mt-10 text-gray-600">Post not found!</p>;

  return (
    <div className="max-w-4xl mx-auto my-10 bg-white rounded-lg shadow-md p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">{post.title}</h1>

      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
        <p>
          By <span className="font-medium text-gray-700">{post.author}</span>
        </p>
        <p>Published on {post.date}</p>
      </div>

      <div className="text-gray-700 leading-relaxed mb-6">
        <p>{post.content}</p>
        <p className="mt-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec commodo, eros eu laoreet convallis...
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Id, eligendi aperiam iure quisquam vitae sit est illum repudiandae architecto tempora qui numquam consequatur odio provident accusantium perspiciatis ullam molestias. Nostrum!
          Alias ut adipisci placeat, eum, impedit accusantium ullam soluta neque, dolorum saepe iste sint tenetur numquam quae unde ipsum nostrum nihil. Voluptatem eligendi expedita veritatis incidunt deleniti molestiae numquam placeat?
          Dolores aliquam magni magnam doloremque expedita, non error porro vitae voluptas fugiat, esse voluptates, explicabo asperiores ducimus nobis? Pariatur porro omnis sapiente quis adipisci minima alias temporibus fugiat quas eaque!
          Odit odio quas ut ad eos doloribus distinctio numquam repellendus? Id tempore assumenda quae vitae, cumque quaerat nesciunt rem ducimus maiores iure voluptate voluptatem odio libero. Debitis commodi fugiat qui.
          Magni praesentium dolores delectus exercitationem, officiis aliquid necessitatibus. Expedita et corrupti, tenetur quisquam beatae illo velit nostrum eos cumque. Ipsa magnam illum maiores molestias porro amet voluptatem dolores ea consequuntur?
          Odit voluptate commodi esse iste libero. Magni rerum dolore, amet ipsum deserunt, libero assumenda id tenetur, voluptatum eos dolorum quas dolores. Consequatur sunt recusandae aliquid facilis sequi error quas tenetur!
          Aliquid, aliquam consectetur numquam deserunt earum veniam. Ipsam libero reprehenderit delectus atque repudiandae earum, facilis nemo vitae ut, eaque perferendis, reiciendis perspiciatis labore vero nulla aperiam id molestiae temporibus inventore?
          Accusamus exercitationem iste saepe autem, suscipit minus adipisci fugit cum aspernatur numquam minima beatae quia sunt, eius a commodi rem est magnam? Voluptatum voluptate natus vel et eius dignissimos odit.
          Animi vero quia alias magni molestias, aperiam earum ex dolorum iste laudantium id vel pariatur nostrum accusamus corrupti repudiandae, adipisci asperiores dolores sunt debitis! Nesciunt aut assumenda beatae molestias nisi.
          Rem quae doloremque quas expedita sequi tempore accusantium accusamus aspernatur enim, consectetur incidunt animi deleniti amet quos cumque quod earum voluptatum, natus quia ut atque obcaecati porro mollitia. Consequatur, aperiam?
          Voluptatem numquam iusto porro distinctio minus repellat repudiandae, aut, facilis quaerat quidem iste libero nobis neque a consequatur cupiditate ab maxime, ipsam recusandae labore. Cupiditate, modi aperiam. Architecto, rem vitae!
          Ullam ipsam eveniet rem facilis doloribus ut veniam corporis modi, obcaecati officia suscipit dolorem sunt harum eius deleniti reprehenderit praesentium, voluptas blanditiis sequi amet odit. Rerum, incidunt saepe? Illo, consequatur?
        </p>
      </div>

      <div className="flex justify-between items-center">
        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          👍 Like
        </button>

        <button
          className="text-blue-600 hover:underline"
          onClick={() => navigate("/")}
        >
          🔙 Back to Posts
        </button>

        <span className="text-sm text-gray-600">{post.likes} Likes</span>
      </div>
    </div>
  );
}
