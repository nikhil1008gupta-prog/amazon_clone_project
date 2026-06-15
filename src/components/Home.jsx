import React from 'react';
import Product from './Product';

function Home() {
  return (
    <div className="max-w-screen-2xl mx-auto">
      <div className="relative">
        {/* Gradient fade effect at bottom of banner */}
        <div className="absolute w-full h-32 bg-gradient-to-t from-[#EAEDED] to-transparent bottom-0 z-20" />
        <img 
          className="w-full object-cover"
          src="https://images-eu.ssl-images-amazon.com/images/G/02/digital/video/merch2016/Hero/Covid19/Generic/GWBleedingHero_ENG_COVIDUPDATE__XSite_1500x600_PV_en-GB._CB428684220_.jpg" 
          alt="Amazon Banner" 
        />
      </div>

      {/* Product Grid */}
      <div className="grid grid-flow-row-dense md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 -mt-12 md:-mt-36 lg:-mt-52 xl:-mt-72 mx-auto relative z-30">
        
        <Product 
          id="12321341"
          title="The Lean Startup: How Constant Innovation Creates Radically Successful Businesses" 
          price={11.96} 
          rating={5} 
          image="https://images-na.ssl-images-amazon.com/images/I/81-QB7nDh4L.jpg" 
        />
        
        <Product 
          id="49538094"
          title="Kenwood kMix Stand Mixer for Baking, Stylish Kitchen Mixer with K-beater" 
          price={239.0} 
          rating={4} 
          image="https://images-na.ssl-images-amazon.com/images/I/81O%2BGNdkzKL._AC_SX450_.jpg" 
        />

        <Product 
          id="4903850"
          title="Samsung LC49RG90SSUXEN 49' Curved LED Gaming Monitor" 
          price={199.99} 
          rating={3} 
          image="https://images-na.ssl-images-amazon.com/images/I/71Swqqe7XAL._AC_SX466_.jpg" 
        />

      </div>
    </div>
  );
}

export default Home;