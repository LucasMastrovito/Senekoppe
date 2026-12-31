export default function Adhesion() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-4xl font-bold text-vert-fonce">Vous voulez participer ?</h1>
      <p className="mb-8">
        Nous vous proposons de participer à ce projet … pour que chaque écolier puisse prendre le chemin de l’école avec crayons et cahiers.
      </p>
      <a
        href="/documents/formulaire.doc"
        download
        className="inline-block rounded-full border border-vert px-5 py-2 text-vert transition hover:bg-vert hover:text-white active:scale-95"
      >
        Télécharger le bulletin
      </a>
    </div>
  );
}