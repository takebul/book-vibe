import React, { use } from "react";

import BookCard from "../ui/BookCard";

const booksPromise = fetch("/booksData.json").then((res) => res.json());

const AllBooks = () => {
  const books = use(booksPromise);

  return (
    <div className="w-11/12 mx-auto my-12 container">
      <h2 className="font-bold text-3xl text-center mb-12">Books</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {books.map((book, index) => {
          return <BookCard key={index} book={book} />;
        })}
      </div>
    </div>
  );
};

export default AllBooks;
