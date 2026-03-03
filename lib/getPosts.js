
export default async function getPost(id) {

    // const result = await fetch("https://dummyjson.com/posts/${id}");
    const result = await fetch(

        `https://dummyjson.com/posts/${id}`
        
    );

    const data = await result.json();

    return data.posts;
}