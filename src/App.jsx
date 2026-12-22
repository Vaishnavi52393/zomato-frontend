
import { useState } from 'react'
import './App.css'

const restaurants = [
  {
    name: 'The Royal Kitchen',
    cuisine: 'North Indian, Mughlai',
    rating: '4.5',
    time: '25-30 min',
    price: '₹250 for one',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600',
    offer: '50% OFF up to ₹100',
    category: 'Biryani',
  },
  {
    name: 'Pizza Paradise',
    cuisine: 'Pizza, Italian, Fast Food',
    rating: '4.3',
    time: '20-25 min',
    price: '₹200 for one',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
    offer: '40% OFF up to ₹80',
    category: 'Pizza',
  },
  {
    name: 'Burger House',
    cuisine: 'Burgers, Fast Food',
    rating: '4.2',
    time: '20-30 min',
    price: '₹180 for one',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
    offer: '30% OFF up to ₹100',
    category: 'Burger',
  },
]

const categories = [
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Biryani', emoji: '🍛' },
  { name: 'Burger', emoji: '🍔' },
  { name: 'Cake', emoji: '🎂' },
  { name: 'Chinese', emoji: '🥡' },
  { name: 'South Indian', emoji: '🥞' },
]

function App() {
  const [search, setSearch] = useState('')

  const filteredRestaurants = restaurants.filter((restaurant) =>
    `${restaurant.name} ${restaurant.cuisine} ${restaurant.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header className="navbar">
        <h1 className="logo">zomato</h1>
        <div className="location">📍 Chhatrapati Sambhajinagar</div>
        <nav>
          <a href="#restaurants">Restaurants</a>
          <a href="#categories">Categories</a>
        </nav>
        <div className="auth">
          <button className="login">Log in</button>
          <button className="signup">Sign up</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h2>Discover the best food & drinks</h2>
          <p>Order your favourite food from the best restaurants near you.</p>

          <div className="search-box">
            <span>📍</span>
            <input placeholder="Enter your location" />
            <span className="search-divider">|</span>
            <span>🔍</span>
            <input
              placeholder="Search restaurants or dishes"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button onClick={() => document.getElementById('restaurants').scrollIntoView()}>
              Search
            </button>
          </div>
        </div>
      </section>

      <main className="container">
        <section className="categories" id="categories">
          <h2>What's on your mind?</h2>
          <div className="category-grid">
            {categories.map((item) => (
              <div className="category-card" key={item.name}>
                <span>{item.emoji}</span>
                <h3>{item.name}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="restaurants" id="restaurants">
          <h2>Popular restaurants near you</h2>

          <div className="restaurant-grid">
            {filteredRestaurants.map((restaurant) => (
              <article className="restaurant-card" key={restaurant.name}>
                <div className="restaurant-image">
                  <img src={restaurant.image} alt={restaurant.name} />
                  <span className="offer">{restaurant.offer}</span>
                </div>
                <div className="restaurant-info">
                  <h3>{restaurant.name}</h3>
                  <span className="rating">★ {restaurant.rating}</span>
                </div>
                <p>{restaurant.cuisine}</p>
                <div className="restaurant-info">
                  <span>{restaurant.price}</span>
                  <span>{restaurant.time}</span>
                </div>
              </article>
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <p className="no-results">No restaurants found. Try another search.</p>
          )}
        </section>
      </main>

      <footer>
        <h2>zomato</h2>
        <p>Discover great food. Enjoy every moment.</p>
        <p>© 2026 Zomato DevSecOps Project</p>
      </footer>
    </div>
  )
}

export default App
