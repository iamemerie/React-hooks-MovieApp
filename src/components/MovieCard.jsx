import { useNavigate } from "react-router-dom";

const MovieCard = ({
  id,
  title = "Movie Title",
  description = "Movie Description",
  posterURL = "https://sm.ign.com/ign_pk/cover/a/avatar-gen/avatar-generations_rpge.jpg",
  rating = 0,
}) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie/${id}`)}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-slate-900/70 shadow-xl shadow-slate-950/40 transition hover:-translate-y-1 hover:border-cyan-400/50"
    >
      <img
        src={posterURL}
        alt={title}
        className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
      />
      <div className="space-y-2 p-4">
        <h2 className="line-clamp-1 text-lg font-extrabold text-white">
          {title}
        </h2>
        <p
          className="line-clamp-3 h-[3lh] text-sm text-slate-300"
          title={description}
        >
          {description}
        </p>
        <p className="inline-flex rounded-full border border-amber-300/40 bg-amber-400/10 px-3 py-1 text-sm font-semibold text-amber-200">
          Rating: {rating}/10
        </p>
      </div>
    </div>
  );
};

export default MovieCard;