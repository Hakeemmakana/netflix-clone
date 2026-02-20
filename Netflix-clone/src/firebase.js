
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, getFirestore, collection,query, where, getDocs } from "firebase/firestore";
import { toast } from "react-toastify";
import { doc, setDoc } from "firebase/firestore";
const firebaseConfig = {
    apiKey: "AIzaSyCSGuzvkJCi3Ryj-Hl7Nq8-sVb_SoU0d0M",
    authDomain: "netflix-clone-53e9e.firebaseapp.com",
    projectId: "netflix-clone-53e9e",
    storageBucket: "netflix-clone-53e9e.firebasestorage.app",
    messagingSenderId: "17769144574",
    appId: "1:17769144574:web:c84f28e664b462994705af"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app)
const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password)
        const user = res.user;
        await addDoc(collection(db, 'user'), {
            uid: user.uid,
            name,
            authProvider: 'local',
            email,
        })
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(' '))
    }

}

const login = async (email, password) => {
    try {

        await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(' '))
        

    }
}
const logout = () => {
    signOut(auth)
}


//--------------db---------------

const addToWishlistF = async (userId, movie) => {
  try {
    await addDoc(
      collection(db, "wishlist"),
      {
        userId: userId,             
        title: movie.title || movie.name || "",
        videoKey: movie.key || "",
        addedAt: new Date(),
      }
    );

    console.log("Added to wishlist");
    return true;
  } catch (error) {
    console.error("Error adding to wishlist:", error);
    return false;
  }
};
const getWishlistF = async (userId) => {
  try {
 
      const q = query(
          collection(db, "wishlist"),
          where("userId", "==", userId)
        );
        console.log('kdjfkdljk')

    const snapshot = await getDocs(q);
    const wishlist = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log("User wishlist:", wishlist);
    return wishlist;

  } catch (error) {
    console.error("Error fetching wishlist:", error);
    return [];
  }
};




export { auth, db, login, signup, logout,
    addToWishlistF,getWishlistF
 }