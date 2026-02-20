import { useEffect } from "react";
import { useWishlist } from "./WishlistContext";
import Navbar from "../Navbar/Navbar";
import './Wishlistpage.css'
const Wishlist = () => {
  const { wishlist, loadWishlist } = useWishlist();

  useEffect(() => {
    loadWishlist(); // fetch wishlist when component mounts
  }, []);

  return (
    <div>
    <Navbar/>
    <br />
    <br />
    <br />
    <div>
        <div className="wishlist" > 

      <h2 >My Wishlist</h2>
        </div>
      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        wishlist.map((m) => <p key={m.id}>{m.name}</p>)
      )}
    </div>
    </div>
  );
};

export default Wishlist;
