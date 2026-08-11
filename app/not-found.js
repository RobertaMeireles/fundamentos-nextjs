import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>404</h1>
      <p>Página não encontrada.</p>

      <Link href={'/'}>
        Voltar para a página inicial
      </Link>
    </div>
  );
}