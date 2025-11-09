import { FaStar, FaEye, FaShareAlt, FaRegBookmark } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    thumbnail_url,
    rating,
    total_view,
    details,
  } = news;

   const formattedDate = new Date(news.author.published_date).toLocaleDateString();


  return (
    <div className="card bg-base-100 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
      {/* Author + Date */}
      <div className="flex bg-base-200 items-center justify-between px-5 pt-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full border"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">
             {formattedDate}
            </p>
          </div>
        </div>
        <button className="btn btn-ghost btn-sm text-gray-500 hover:text-primary flex gap-2">
            <FaRegBookmark />

          <FaShareAlt size={16} />
        </button>
      </div>

      {/* Thumbnail */}
      <figure className="px-5 pt-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl w-full h-52 object-cover"
        />
      </figure>

      {/* Body */}
      <div className="card-body px-5">
        <h2 className="card-title text-lg font-bold leading-snug">{title}</h2>
        
          {details.length > 160 ? (
            <>
                {details.slice(0, 160)}...
          <span className="text-primary font-semibold cursor-pointer hover:underline">Read More</span>
        
            </>
             
          ) : (
            details
          )
        }
       

        {/* Tags
        <div className="flex flex-wrap gap-2 mt-3">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="badge badge-outline badge-sm text-xs capitalize"
            >
              #{tag}
            </span>
          ))}
        </div> */}

        {/* Footer */}
        <div className="flex justify-between items-center mt-4 border-t pt-3">
            {/* rating */}
          <div className="flex items-center gap-2 text-yellow-500 font-medium">
            {Array.from({length: rating.number}).map((_, i)=>(
                <FaStar key={i}/>
            ))}
            
            <span>{rating.number}</span>
            <span className="badge badge-warning text-white ml-1">
              {rating.badge}
            </span>
          </div>

            {/* views */}
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <FaEye />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
