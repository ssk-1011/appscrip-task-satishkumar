// // components/Header.js
// import React from 'react';
// import './Header.css';

// const Header = () => {
//   return (
//     <header className="header">
//       <div className="container">
//         <div className="header-content">
//           <div className="logo">SHOP.CO</div>
          
//           <nav>
//             <ul className="nav-links">
//               <li><a href="#shop">Shop</a></li>
//               <li><a href="#onsale">On Sale</a></li>
//               <li><a href="#newarrivals">New Arrivals</a></li>
//               <li><a href="#brands">Brands</a></li>
//             </ul>
//           </nav>
          
//           <div className="header-actions">
//             <div className="search-bar">
//               <input type="text" placeholder="Search for products..." />
//               <button className="icon-button">🔍</button>
//             </div>
//             <button className="icon-button">🛒</button>
//             <button className="icon-button">👤</button>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;  


// components/Header.js
import React from 'react';
import './Header.css';

const Header = ({ setSearchQuery }) => {
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">SHOP.CO</div>
          
          <nav>
            <ul className="nav-links">
              <li><a href="#shop">Shop</a></li>
              <li><a href="#onsale">On Sale</a></li>
              <li><a href="#newarrivals">New Arrivals</a></li>
              <li><a href="#brands">Brands</a></li>
            </ul>
          </nav>
          
          <div className="header-actions">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search for products..."
                onChange={handleSearch}
              />
              <button className="icon-button">🔍</button>
            </div>
            <button className="icon-button">🛒</button>
            <button className="icon-button">👤</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;


