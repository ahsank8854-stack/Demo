import React from "react";
import "./Home.css";
// import img1 from "../assets/hero.jpg";

const Home = () => {
    return (
        <div className="home">

            {/* Categories */}
            <section className="categories">
                <h2 style={{marginTop:'4rem'}}>Shop by Category</h2>
                <div className="category-box">
                    <div className="card">Electronics</div>
                    <div className="card">Clothing</div>
                    <div className="card">Shoes</div>
                    <div className="card">Watches</div>
                </div>
            </section>

            {/* Products */}
            <section className="products">
                <h2>Featured Products</h2>

                <div className="product-grid">
                    <div className="product-card">
                        <img style={{width:'300px',height:'40vh'}} src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUywJPZOdD_NfnkXNcCOF7ZBIsczdg6UzLjQ&s' alt="" />
                        <h3>Product 1</h3>
                        <p>₹40,500</p>
                        <p>Screen quality (Full HD, 4K etc.)</p>
                        <p>Fast processor (Intel i5 / i7)</p>
                        <p>Smooth multitasking</p>
                        
                        <button>Add to Cart</button>
                    </div>

                    <div className="product-card">
                        <img style={{width:'300px',height:'40vh'}} src='https://assets.christiandior.com/is/image/diorprod/683M697A3035C980_SBG_E01-4?$r2x3_raw$&crop=0,0,4000,5000&wid=1334&hei=2000&scale=1&bfc=on&qlt=85' alt="" />
                        <h3>Product 2</h3>
                        <p>₹1499</p>
                        <p>Soft cotton material</p>
                        <p>Comfortable for all-day wear</p>
                        <p>Long-lasting color</p>
                        <button>Add to Cart</button>
                    </div>

                    <div className="product-card">
                        <img style={{width:'400px',height:"40vh"}} src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDwT7r0A1zcFtzyMC3ORPh0WnnWCS0aM3DvQ&s' alt="" />
                        <h3>Product 3</h3>
                        <p>₹799</p>
                        <p>Soft inner sole</p>
                        <p>All-day comfort</p>
                        <p>Modern design</p>
                        <button>Add to Cart</button>
                    </div>

                    <div className="product-card">
                        <img style={{width:'250px'}} src='https://img.watchtime.in/Gallery/jacob-co-epic-x-ex110-20-aa-ar-abrua-large_172206533866a4a1bad5277.jpg' alt="" />
                        <h3>Product 4</h3>
                        <p>₹1999</p>
                        <p>High-quality material (metal / leather strap)</p>
                        <p>Durable aur long-lasting</p>
                        <p>High-end look</p>
                        <button>Add to Cart</button>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;