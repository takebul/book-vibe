import React from "react";
import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router";

const BookCard = ({ book }) => {
  return (
    <Link to={`/bookDetails/${book.bookId}`}>
      <div className="card bg-base-100 shadow-sm">
        <figure className="p-6 ">
          <img
            src={book.image}
            alt={book.bookName}
            className="h-70 rounded-xl"
          />
        </figure>
        <div className="card-body">
          <div className="flex items-center gap-2">
            {book.tags.map((tag, index) => {
              return (
                <div
                  key={index}
                  className="badge text-green-500 bg-green-100 font-bold p-3"
                >
                  {tag}
                </div>
              );
            })}
          </div>
          <h2 className="card-title font-bold text-2xl">{book.bookName}</h2>
          <p className="font-semibold pb-3">By : {book.author} </p>

          <div className="card-actions justify-between border-t border-dashed pt-4 border-gray-300">
            <div className="font-semibold">{book.category}</div>
            <div className="flex items-center gap-2 font-semibold">
              {book.rating} <FaRegStar />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
