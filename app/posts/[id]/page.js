

export default async function PostPage({params}) {

    const {id} = params;
    const post = await getPost(id);

  return (

    <div className="mt-3">


      <h4>{post.title}</h4>
        
     </div>

  )

}
