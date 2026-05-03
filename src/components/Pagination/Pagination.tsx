import Link from "next/link";
import styles from "./Pagination.module.scss";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

function getPageHref(page: number) {
  return page === 1 ? "/" : `/?page=${page}`;
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const previousPage = currentPage - 1;
  const nextPage = currentPage + 1;

  return (
    <nav className={styles.pagination} aria-label="Paginacao da Pokedex">
      {currentPage > 1 ? (
        <Link href={getPageHref(previousPage)} className={styles.link}>
          Anterior
        </Link>
      ) : (
        <span className={styles.disabled}>Anterior</span>
      )}

      <span className={styles.current} aria-live="polite">
        Pagina {currentPage.toLocaleString("pt-BR")} de {totalPages.toLocaleString("pt-BR")}
      </span>

      {currentPage < totalPages ? (
        <Link href={getPageHref(nextPage)} className={styles.link}>
          Proxima
        </Link>
      ) : (
        <span className={styles.disabled}>Proxima</span>
      )}
    </nav>
  );
}
