// servercomponent

// export default async function BlogPage({ params }) {
 

//   const { id } = await params;

//   return (
//     <div className="mt-4">
//       The blog id is: {id}

//       </div>

//   );
// }


//clinent component
import { notFound } from "next/navigation";

export default async function BlogPage({ params }) {
 

  const { id } = await params;

  if(id === 3) {
    notFound();
  }

  return (
    <div className="mt-4">
      The blog id is: {id}

      </div>

  );
}
