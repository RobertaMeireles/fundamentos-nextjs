import styles from './todo.module.css'; 
import Link from "next/link"; 
import { getAll } from "@/funcoes/minhasFuncoes"; 

export default async function TodoPage() { 
  const todos = await getAll('https://jsonplaceholder.typicode.com/todos'); 
  
  return ( 
    <> 
      <h1 className={styles.title}>Meus TODOs</h1> 
      <ul className={styles.todoList}> 
        {todos.map(todo => ( 

          <li key={todo.id}> 

            <Link href={`/todo/${todo.id}`}>
              {todo.title}
            </Link> 
            
          </li> 

        ))} 
      </ul> 
    </> 
  ); 
}
