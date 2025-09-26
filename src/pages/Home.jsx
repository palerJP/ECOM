import React from 'react';

function Home() {
  return (
    <div className="home" style={{ textAlign: "center", padding: "20px" }}>
      <h2 style={{ fontSize: "50px" }}>🔥 Best Deals Today!</h2>
      <p>Get the latest fashion at the lowest prices!</p>

      {/* Product photos */}
      <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap", marginTop: "20px" }}>
        <img
          src="https://i.etsystatic.com/8960179/r/il/28b083/4822473692/il_794xN.4822473692_4drf.jpg"
          alt="Casual T-shirt"
          style={{ width: "450px", borderRadius: "10px" }}
        />
        <img
          src="https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/5d40adba58d446cfb32e20b75f966cbe_9366/Adizero_EVO_SL_Shoes_Black_JP7149_01_00_standard.jpg"
          alt="Affordable sneakers"
          style={{ width: "450px", borderRadius: "10px" }}
        />
        <img
          src="https://thebobostore.pk/media/mf_webp/jpg/media/catalog/product/cache/8f85c997f89134b103ba9d7bf5592860/4/3/ben10-school-bag-for-boys.webp"
          alt="Ben 10 Bag"
          style={{ width: "450px", borderRadius: "10px" }}
        />
      </div>
    </div>
  );
}

export default Home;
