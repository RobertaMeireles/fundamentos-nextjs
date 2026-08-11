import Link from "next/link";
import { getTodoCommentsById } from "@/funcoes/minhasFuncoes";

export default async function commentsDetail({ params }) {
  const { id, commentId } = await params;
  console.log(id)

return (
  <>
    <h1>TODO {id}</h1>
    <p>Detalhes do Comentário {commentId} do todo {id}</p>
  </>
  );
}