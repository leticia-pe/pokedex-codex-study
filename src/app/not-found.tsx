import Link from "next/link";
import styles from "./not-found.module.scss";

export default function NotFound() {
  return (
    <main className={styles.notFound}>
      <p className={styles.eyebrow}>404</p>
      <h1>Pagina nao encontrada</h1>
      <p>Essa parte da Pokedex ainda nao tem dados para exibir.</p>
      <Link href="/" className={styles.link}>
        Voltar para o inicio
      </Link>
    </main>
  );
}
