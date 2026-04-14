import React, { useContext, useEffect, useState } from "react";
import BookCard from "../ui/BookCard";
import { BookContext } from "../../Context/BookContext";

const ListedReadList = ({ sortingType }) => {
  const { readList } = useContext(BookContext);

  const [filteredReadList, setFilterReadList] = useState(readList);

  console.log(filteredReadList, "filteredReadList");

  useEffect(() => {
    if (sortingType) {
      if (sortingType === "pages") {
        const sortedData = [...readList].sort(
          (a, b) => a.totalPages - b.totalPages,
        );
        console.log(sortedData);
        setFilterReadList(sortedData);
      } else if (sortingType === "rating") {
        const sortedData = [...readList].sort((a, b) => a.rating - b.rating);
        console.log(sortedData);
        setFilterReadList(sortedData);
      }
    }
  }, [sortingType, readList]);

  if (filteredReadList.length === 0) {
    return (
      <div className="h-[50vh] bg-gray-100 flex items-center justify-center ">
        <h2 className="font-bold text-3xl">No read list data found</h2>
      </div>
    );
  }
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-4">
        {filteredReadList.map((book, ind) => (
          <BookCard key={ind} book={book} />
        ))}
      </div>
    </div>
  );
};

export default ListedReadList;
