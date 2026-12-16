type Props = {
  url: string;
  alcada?: number;
};

export default function InformeVendes({ url, alcada = 720 }: Props) {
  return (
    <iframe
      title="Informe de vendes de PratShop"
      src={url}
      style={{ width: "100%", height: alcada, border: 0 }}
      allowFullScreen
      sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
    />
  );
}
