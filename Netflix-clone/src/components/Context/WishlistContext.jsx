import { createContext, useContext, useEffect, useState } from "react";
import { addToWishlistF, db, getWishlistF } from "../../firebase";
import { getAuth } from "firebase/auth";
import { collection, getDocs, setDoc, doc } from "firebase/firestore";

const WishlistContext = createContext(null);

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  const auth = getAuth();

  // Load wishlist on login
  const loadWishlist = async () => {
    const user = auth.currentUser;

    if (!user) return;

    const data=await getWishlistF(user.uid)
    console.log(data)
  };
  

  // Add movie to wishlist
  const addToWishlist = async (movie) => {
    const user = auth.currentUser;
    if (!user) {
      alert("Please login!");
      return;
    }
    console.log(user.uid)
    try {
      
      addToWishlistF(user.uid,movie)
      // const res=await setDoc(
      //   doc(db, "users", user.uid, "wishlist", movie.id),
      //   movie
      // );
    } catch (error) {
      console.log(error)
    }

   
    setWishlist((prev) => [...prev, movie]);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, loadWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};
