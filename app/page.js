const names = ["Matheus", "Enzo", "Rosana", "Nélio"];

export default function Home() {
  return names.map((name) => <div key={name}>{name}</div>);
}
