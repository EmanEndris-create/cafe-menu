import React from 'react';
import americano from '../coffee images/americano.jpg';
import cappuccino from '../coffee images/cappuccino.jpg';
import espresso from '../coffee images/espresso.jpg';
import latte from '../coffee images/latte.jpg';
import MenuItem from './MenuItem';

function MainMenu() {
  return (
    <div>
      <main className="menu-wrapper">

        <h2 className="category-title">Featured Brews</h2>

        <div className="menu-grid">

            <MenuItem
                image={espresso}
                alt="classNameic Espresso shot"
                name="Espresso"
                price="$3.50"
                description="A concentrated shot of dark, rich coffee. The purest expression of our roast."
            />

            <MenuItem
                image={cappuccino}
                alt="Cappuccino with foam art"
                name="Cappuccino"
                price="$5.25"
                description="Equal parts espresso, steamed milk, and thick microfoam. Balanced and classNameic."
            />

            <MenuItem
                image={latte}
                alt="Latte with milk"
                name="Caffè Latte"
                price="$5.50"
                description="Rich espresso topped with steamed milk and a light layer of foam. Creamy and smooth."
            />

            <MenuItem
                image={americano}
                alt="Americano black coffee"
                name="Americano"
                price="$4.00"
                description="Espresso shots topped with hot water, producing a light layer of crema."
            />

        </div>

      </main>
    </div>
  )
}

export default MainMenu;
