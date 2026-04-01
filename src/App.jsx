import './App.css'
import Card from "./components/card";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

 const products = [
    {
      id: 1,
      title: "Laptop",
      price: 1000,
      img: "./assets/shopping.webp",
    },
    {
      id: 2,
      title: "Phone",
      price: 600,
      img: "./assets/f11c3bb618c747b9a726b1be001e23ba.webp",
    },
    {
      id: 3,
      title: "Headphones",
      price: 150,
      img: "./assets/61RahTQtAqL._AC_UF894,1000_QL80_.jpg",
    },
  ];

  const AddToCart = (title) => {
    console.log(`${title} added to cart`);
    toast.success(`${title} added to cart ✅`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Product List 
      </h1>

      <div className="flex flex-wrap gap-6 justify-center">
        {products.map((product) => (
          <Card
            key={product.id}
            title={product.title}
            price={product.price}
            img={product.img}
            onAdd={() => AddToCart(product.title)}
          />
        ))}
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
    
}

export default App
