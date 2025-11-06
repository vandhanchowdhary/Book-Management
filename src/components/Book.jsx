import "./style.css";

function Book(props) {
  return (
    <div className="book-card">
      <img
        src={props.bookDetails.coverImage}
        alt="Cover of the book"
        width="75px"
        height="100px"
        className="book-cover"
      />
      <div className="book-details">
        <h3 className="book-title">{props.bookDetails.title}</h3>
        <h4 className="book-author">By: {props.bookDetails.author}</h4>
        <p className="book-date">Published on: {props.bookDetails.publishedDate}</p>
        <p className="book-desc">{props.bookDetails.description}</p>
      </div>
    </div>
  );
}

export default Book;
