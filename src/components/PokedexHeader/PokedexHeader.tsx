import styles from "./PokedexHeader.module.scss";

type PokedexHeaderProps = {
  total: number;
  pageSize: number;
};

export function PokedexHeader({ total, pageSize }: PokedexHeaderProps) {
  return (
    <header className={styles.header}>
      <div>
        <p className={styles.kicker}>PokeAPI + Next.js</p>
        <h1>Pokedex</h1>
        <p className={styles.copy}>
          Explore os Pokemon com paginas estaticamente cacheadas, imagens otimizadas e dados servidos pela API aberta da
          PokeAPI.
        </p>
      </div>

      <dl className={styles.stats} aria-label="Resumo da Pokedex">
        <div>
          <dt>Total</dt>
          <dd>{total.toLocaleString("pt-BR")}</dd>
        </div>
        <div>
          <dt>Por pagina</dt>
          <dd>{pageSize}</dd>
        </div>
      </dl>
    </header>
  );
}
