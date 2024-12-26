import Comment from "./Comment";

const CommentList = ({ comments = [], isCommentLoading, onReply }) => {
  const groupCommentsByParent = (comments) => {
    // console.log("SHOW COMMENT ????????/ ", comments)
    const map = {};
    comments.forEach((comment) => {
      map[comment.id] = { ...comment, nestedComments: [] };
    });
    comments.forEach((comment) => {
      if (comment.parentId) {
        map[comment.parentId].nestedComments.push(map[comment.id]);
      }
    });
    return Object.values(map).filter((comment) => !comment.parentId);
  };

  const groupedComments = groupCommentsByParent(comments);

  return (
    <div>
      {groupedComments.map((comment) => (
        <Comment
          key={comment.id}
          comment={comment}
          date={comment.createdAt}
          isCommentLoading={isCommentLoading}
          nestedComments={comment.nestedComments}
          onReply={onReply}
        />
      ))}
    </div>
  );
};

export default CommentList;
