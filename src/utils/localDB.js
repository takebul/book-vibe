const getAllReadListFromLocalDB = () => {
    const allReadList = localStorage.getItem('readList')

    if (allReadList) {
        return JSON.parse(allReadList);
    } else {
        return [];
    }
}

const addReadListToLocalDB = (book) => {
    const allBooks = getAllReadListFromLocalDB();
    const isAllReadyExist = allBooks.find(bk => bk.bookId === book.bookId)
    
    if (!isAllReadyExist) {
        // Ei data ta local db te add korte chai 
        allBooks.push(book);
        localStorage.setItem("readList", JSON.stringify(allBooks))
    }
};

const getAllWishListFromLocalDB = () => {
    const allWishList = localStorage.getItem('wishList');

    if (allWishList) {
        return JSON.parse(allWishList)
    } else {
        return [];
    }
}

const addWishListFromLocalDB = (book) => {
    const allWishListBooks = getAllWishListFromLocalDB();

    const isAllReadyWishListExist = allWishListBooks.find(bk => bk.bookId === book.bookId)

    if (!isAllReadyWishListExist) {
        allWishListBooks.push(book)
        localStorage.setItem(JSON.stringify("wishList", allWishListBooks))
    }
}

export{getAllReadListFromLocalDB, addReadListToLocalDB, getAllWishListFromLocalDB, addWishListFromLocalDB}