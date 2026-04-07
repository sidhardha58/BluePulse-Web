type GraphCardProps = {
  title: string;
  src: string;
};

export default function GraphCard({ title, src }: GraphCardProps) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-4 border">
      <h2 className="font-semibold mb-3 text-blue-700">{title}</h2>

      <iframe
        width="500"
        height="270"
        style={{ border: "1px solid #cccccc" }}
        src={src}
      ></iframe>
    </div>
  );
}