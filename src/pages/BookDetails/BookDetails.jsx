// import React, { use } from "react";
import { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContext } from "../../Context/BookContext";

// const booksPromise = fetch("/booksData.json").then((res) => res.json());
//   const books = use(booksPromise);

const BookDetails = () => {
  const { bookId: bookParamsId } = useParams();
  //   console.log(bookId, "id");

  const books = useLoaderData();
  //   console.log(books);
  const expectedBook = books.find(
    (book) => book.bookId === Number(bookParamsId),
  );
  // console.log(expectedBook, "expectedBook");

  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = expectedBook;

  const { handleMarkAsRead, handleWishList } = useContext(BookContext);

  return (
    <div className="w-11/12 mx-auto my-8">
      <div className="grid lg:grid-cols-3 bg-base-100 container mx-auto">
        <figure className="bg-gray-100 rounded-xl py-8 lg:w-full flex items-center justify-center">
          <img src={image} alt={bookName} className="h-100" />
        </figure>
        <div className="card-body lg:col-span-2">
          <h2 className="card-title text-2xl">{bookName}</h2>
          <h2 className="card-title">By: {author}</h2>
          <p className="py-2 border-y text-lg">{category} </p>
          <p>
            <span className="font-semibold">Review: </span> {review}
          </p>
          <div className="flex items-center gap-2 border-b pb-6">
            {tags.map((tag, index) => {
              return (
                <div
                  key={index}
                  className="badge text-green-500 bg-green-100 font-bold p-3"
                >
                  #{tag}
                </div>
              );
            })}
          </div>
          <div className="flex gap-10 mt-3">
            <div className="space-y-3 text-gray-600">
              <p>Number of Pages: </p>
              <p>Publisher: </p>
              <p>Year of Publishing: </p>
              <p>Rating: </p>
            </div>
            <div className="space-y-3 font-semibold">
              <p>{totalPages} </p>
              <p>{publisher} </p>
              <p>{yearOfPublishing} </p>
              <p>{rating} </p>
            </div>
          </div>
          <div className="card-actions mt-4 flex gap-2">
            <button
              className="btn"
              onClick={() => handleMarkAsRead(expectedBook)}
            >
              Mark as Read
            </button>
            <button
              className="btn btn-info text-white"
              onClick={() => handleWishList(expectedBook)}
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
