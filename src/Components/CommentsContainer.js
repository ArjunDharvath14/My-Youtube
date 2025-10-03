const CommentsData = [
  {
    name: "Arjun",
    text: "Good Video, Will Watch Again",
    replies: [
      {
        name: "Arjun",
        text: "Good Video, Will Watch Again",
        replies: [
          {
            name: "Arjun",
            text: "Good Video, Will Watch Again",
            replies: []
          }
        ]
      }
    ]
  },
  {
    name: "Arjun",
    text: "Good Video, Will Watch Again",
    replies: []
  },
  {
    name: "Arjun",
    text: "Good Video, Will Watch Again",
    replies: []
  }
];

const Comment = ({ data }) => {
  const { name, text, replies } = data;
  return (
    <div className="mt-2">
      <div className="flex shadow-sm bg-gray-100 p-2 rounded-lg">
        <img
          className="w-8 h-8"
          alt="user"
          src="https://static.vecteezy.com/system/resources/previews/005/005/788/non_2x/user-icon-in-trendy-flat-style-isolated-on-grey-background-user-symbol-for-your-web-site-design-logo-app-ui-illustration-eps10-free-vector.jpg"
        />
        <div className="px-3">
          <p className="font-bold">{name}</p>
          <p>{text}</p>
        </div>
      </div>

      {/* Render replies if any */}
      {replies && replies.length > 0 && (
        <div className="pl-5 border-l-2 border-gray-400 ml-5">
          <CommentList comments={replies} />
        </div>
      )}
    </div>
  );
};

const CommentList = ({ comments }) => {
  return (
    <div>
      {comments.map((comment, index) => (
        <Comment key={index} data={comment} />
      ))}
    </div>
  );
};

const CommentsContainer = () => {
  return (
    <div className="m-5 p-2">
      <h1 className="text-3xl font-bold">Comments:</h1>
      <CommentList comments={CommentsData} />
    </div>
  );
};

export default CommentsContainer;
