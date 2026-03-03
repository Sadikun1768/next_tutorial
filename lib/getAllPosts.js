
export default async function getPost() {

    const result = await fetch("https://dummyjson.com/posts?limit=5");

    const data = await result.json();

    return data.posts;
}