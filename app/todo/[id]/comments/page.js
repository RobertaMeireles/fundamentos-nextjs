
import styles from '../../todo.module.css';
import Link from "next/link"; 
import { getComments } from "@/funcoes/minhasFuncoes"; 

export default async function CommentsPage({ params }) { 
  const { id } = await params;
  const comments = await getComments('https://jsonplaceholder.typicode.com/todo/', id); 

  return ( 
    <> 
      <h1>Comentários do TODO {id}</h1>
      <ul className={styles.todoList}> 
        {comments.map(comment => ( 

          <li key={comment.id}> 
            <Link href={`/todo/${id}/comments/${comment.id}`}>
              {comment.name}
            </Link> 
            
          </li> 
        ))} 
      </ul>   

      <Link href={'/todo'}>
        Voltar para Todos os Todos
      </Link>

      <Link href={`/todo/${id}`}>
        Voltar para a lista desse Todo
      </Link>
    </> 
  ); 
}
