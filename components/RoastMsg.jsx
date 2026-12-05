export default function RoastMsg({ roast }) {
  return (
    <div className="roast">
      <span className="roast__tag">
        [AI ROAST]
      </span>

      <span>
        {roast}
      </span>
    </div>
  );
}