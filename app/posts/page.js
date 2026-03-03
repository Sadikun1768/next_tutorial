

import getAllPosts from '@/lib/getPosts';


export default async function Posts() {

    const posts = await getAllPosts()

    // console.log(posts);

    return (
        <div className='mt-6 px-5 gap-3'>

            <h3>Posts</h3>

            {posts.map((post) => (

                //    <li key={post.id}>{post.title}-{post.views}-{post.userId}-{post.tags.join(", ")}</li>
                    <li key={post.id}>{JSON.stringify(post)}</li>


                // <>
                //     <li key={`${post.id}-title`}>{post.title}</li>
                //     <li key={`${post.id}-tags`}>{post.tags.join(", ")}</li>
                // </>




            )

            )}

        </div>
    )
}

// export default async function Page() {
//   const data = await fetch('https://api.vercel.app/blog')
//   const posts = await data.json()
//   return (
//     <ul>
//       {posts.map((post) => (
//         <li key={post.id}>{post.title}</li>
//       ))}
//     </ul>
//   )
// }




