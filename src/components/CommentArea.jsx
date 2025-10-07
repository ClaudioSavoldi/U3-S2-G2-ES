import { useState, useEffect } from "react";

import CommentList from "./CommentList";
import AddComment from "./AddComment";
import Loading from "./Loading";
import Error from "./Error";

const CommentArea = ({ asin }) => {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!asin) return;

    const fetchComments = async () => {
      setIsLoading(true);

      try {
        const response = await fetch("https://striveschool-api.herokuapp.com/api/comments/" + asin, {
          headers: {
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGNkMGE3ZDZmMzAyMjAwMTUxMDgwYmUiLCJpYXQiOjE3NTk4MzkzNjksImV4cCI6MTc2MTA0ODk2OX0.PBcnM9uBUhfEDLU5BDJMl9eviCY5qM4E1wIp32qxuIw",
          },
        });
        if (response.ok) {
          const data = await response.json();
          setComments(data);
          setIsError(false);
        } else {
          setIsError(true);
        }
      } catch (error) {
        console.log(error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchComments();
  }, [asin]);

  return (
    <div className="text-center">
      {isLoading && <Loading />}
      {isError && <Error />}
      <AddComment asin={asin} />
      <CommentList commentsToShow={comments} />
    </div>
  );
};

export default CommentArea;
