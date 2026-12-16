import InformeVendes from "../components/InformeVendes";

const URL_INFORME =
  "https://datastudio.google.com/embed/reporting/7b000f1b-25b4-455b-8bed-06a6ba60c5c6/page/TlJ0C";

export default function Informes() {
  return (
    <main>
      <h2>Informe de vendes</h2>
      <InformeVendes url={URL_INFORME} />
    </main>
  );
}
