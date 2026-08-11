import Link from "next/link";
import { getById } from "@/funcoes/minhasFuncoes";

export default async function TodoDetail({ params }) {
  const { id } = await params;

  const todo = await getById(
    "https://jsonplaceholder.typicode.com/todos/",
    id
  );

  return (
    <>
      <h1>Meu TODO {todo.id}</h1>

      <p>{todo.id} - {todo.title}</p>

      <p>
        Estado: {todo.completed ? "Concluído" : "Pendente"}
      </p>

      <br></br>
      <Link href={`/todo/${id}/comments`}>
        Ver comentários
      </Link>

      <br></br>
      <br></br>
      <Link href={'/todo'}>
        Voltar para meus Todos
      </Link>
      
      <br></br>
      <br></br>
    </>
  );
}
