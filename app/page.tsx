"use client";

import { useState } from "react";

export default function Home() {

  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);

  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial",
        backgroundColor: "#000000",
        minHeight: "100vh",
        color: "white",
      }}
    >

      {/* Heading */}
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "bold",
          color: "white",
        }}
      >
        Shop Compare
      </h1>

      {/* Description */}
      <p
        style={{
          marginTop: "20px",
          fontSize: "20px",
          color: "#cccccc",
        }}
      >
        Compare grocery prices across Blinkit,
        Zepto and BigBasket
      </p>

      {/* Cart Count */}
      <h2
        style={{
          marginTop: "20px",
          color: "#00ff99",
        }}
      >
        Cart Items: {cartCount}
      </h2>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search tomato or milk..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          marginTop: "30px",
          padding: "15px",
          width: "400px",
          fontSize: "18px",
          borderRadius: "10px",
          border: "1px solid #444",
          color: "white",
          backgroundColor: "#111",
        }}
      />

      {/* TOMATO CARD */}
      {search.toLowerCase() === "tomato" && (

        <div
          style={{
            marginTop: "50px",
            backgroundColor: "#111",
            padding: "30px",
            borderRadius: "20px",
            maxWidth: "700px",
            border: "1px solid #333",
          }}
        >

          <h2
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              color: "white",
            }}
          >
            Tomato 1 KG
          </h2>

          <p
            style={{
              marginTop: "10px",
              color: "#999",
            }}
          >
            Compare prices instantly
          </p>

          {/* Platform Cards */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "30px",
            }}
          >

            {/* Blinkit */}
            <div
              style={{
                border: "1px solid #333",
                padding: "20px",
                borderRadius: "15px",
                width: "180px",
                backgroundColor: "#1a1a1a",
              }}
            >
              <h3>Blinkit</h3>

              <p
                style={{
                  fontSize: "30px",
                  fontWeight: "bold",
                }}
              >
                ₹48
              </p>

              <p>10 mins</p>

              <button
                onClick={() => setCartCount(cartCount + 1)}
                style={{
                  marginTop: "15px",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "#222",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>

            </div>

            {/* Zepto */}
            <div
              style={{
                border: "2px solid green",
                backgroundColor: "#0f1f0f",
                padding: "20px",
                borderRadius: "15px",
                width: "180px",
              }}
            >
              <h3>Zepto</h3>

              <p
                style={{
                  fontSize: "30px",
                  fontWeight: "bold",
                }}
              >
                ₹42
              </p>

              <p>12 mins</p>

              <p
                style={{
                  color: "#00ff99",
                  fontWeight: "bold",
                  marginTop: "10px",
                }}
              >
                Cheapest
              </p>

              <button
                onClick={() => setCartCount(cartCount + 1)}
                style={{
                  marginTop: "15px",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "green",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>

            </div>

            {/* BigBasket */}
            <div
              style={{
                border: "1px solid #333",
                padding: "20px",
                borderRadius: "15px",
                width: "180px",
                backgroundColor: "#1a1a1a",
              }}
            >
              <h3>BigBasket</h3>

              <p
                style={{
                  fontSize: "30px",
                  fontWeight: "bold",
                }}
              >
                ₹45
              </p>

              <p>25 mins</p>

              <button
                onClick={() => setCartCount(cartCount + 1)}
                style={{
                  marginTop: "15px",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "#222",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>

            </div>

          </div>

        </div>
      )}

      {/* MILK CARD */}
      {search.toLowerCase() === "milk" && (

        <div
          style={{
            marginTop: "50px",
            backgroundColor: "#111",
            padding: "30px",
            borderRadius: "20px",
            maxWidth: "700px",
            border: "1px solid #333",
          }}
        >

          <h2
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              color: "white",
            }}
          >
            Milk 1L
          </h2>

          <p
            style={{
              marginTop: "10px",
              color: "#999",
            }}
          >
            Compare prices instantly
          </p>

          {/* Platform Cards */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "30px",
            }}
          >

            {/* Blinkit */}
            <div
              style={{
                border: "1px solid #333",
                padding: "20px",
                borderRadius: "15px",
                width: "180px",
                backgroundColor: "#1a1a1a",
              }}
            >
              <h3>Blinkit</h3>

              <p
                style={{
                  fontSize: "30px",
                  fontWeight: "bold",
                }}
              >
                ₹62
              </p>

              <p>10 mins</p>

              <button
                onClick={() => setCartCount(cartCount + 1)}
                style={{
                  marginTop: "15px",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "#222",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>

            </div>

            {/* BigBasket */}
            <div
              style={{
                border: "2px solid green",
                backgroundColor: "#0f1f0f",
                padding: "20px",
                borderRadius: "15px",
                width: "180px",
              }}
            >
              <h3>BigBasket</h3>

              <p
                style={{
                  fontSize: "30px",
                  fontWeight: "bold",
                }}
              >
                ₹58
              </p>

              <p>25 mins</p>

              <p
                style={{
                  color: "#00ff99",
                  fontWeight: "bold",
                  marginTop: "10px",
                }}
              >
                Cheapest
              </p>

              <button
                onClick={() => setCartCount(cartCount + 1)}
                style={{
                  marginTop: "15px",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "green",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>

            </div>

            {/* Zepto */}
            <div
              style={{
                border: "1px solid #333",
                padding: "20px",
                borderRadius: "15px",
                width: "180px",
                backgroundColor: "#1a1a1a",
              }}
            >
              <h3>Zepto</h3>

              <p
                style={{
                  fontSize: "30px",
                  fontWeight: "bold",
                }}
              >
                ₹60
              </p>

              <p>15 mins</p>

              <button
                onClick={() => setCartCount(cartCount + 1)}
                style={{
                  marginTop: "15px",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "#222",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>

            </div>

          </div>

        </div>
      )}

    </main>
  );
}