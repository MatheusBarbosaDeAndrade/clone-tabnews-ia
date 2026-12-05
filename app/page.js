import ConfettiCelebration from "./confetti-celebration";

// Gera a página estaticamente e a regenera em segundo plano a cada 60s (ISR),
// evitando esperar a API do TabNews a cada requisição.
export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?page=1&per_page=1&strategy=new`,
      { next: { revalidate: 60 } },
    );

    if (!response.ok) return null;

    const totalRows = response.headers.get("x-pagination-total-rows");
    const total = Number(totalRows);

    return totalRows !== null && Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main>
      <ConfettiCelebration />

      <h1>Em Construção</h1>

      <p>O "TabNews" está voltando</p>

      <p className="message">
        Estamos nesse exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>

      <p className="total">
        {totalContents === null ? (
          "Não foi possível carregar o total de conteúdos publicados."
        ) : (
          <>
            <strong>{totalContents.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        )}
      </p>

      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Acesse o site oficial do TabNews
      </a>
    </main>
  );
}
