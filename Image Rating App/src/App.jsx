import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  const loadImage = () => {
    setImage(
      `https://picsum.photos/600/400?random=${Date.now()}`
    );
    setMessage("");
  };

  useEffect(() => {
    loadImage();
  }, []);

  const handleLike = () => {
    setLikes(likes + 1);
    setMessage(
      "🎉 Awesome! You have great taste."
    );
  };

  const handleDislike = () => {
    setDislikes(dislikes + 1);
    setMessage(
      "😅 Oops! AI is still learning."
    );
  };

  return (
    <div className="container">

      <h1>
        🤖 AI Image Rating App
      </h1>

      <div className="image-box">
        <img
          src={image}
          alt="Random Image"
        />
      </div>

      <div className="buttons">

        <button
          className="like"
          onClick={handleLike}
        >
          👍 Like
        </button>

        <button
          className="dislike"
          onClick={handleDislike}
        >
          👎 Dislike
        </button>

      </div>

      <button
        className="next-btn"
        onClick={loadImage}
      >
        🔄 Next Image
      </button>

      <h3>{message}</h3>

      <div className="stats">
        <p>
          👍 Likes: {likes}
        </p>

        <p>
          👎 Dislikes: {dislikes}
        </p>
      </div>

    </div>
  );
}

export default App;