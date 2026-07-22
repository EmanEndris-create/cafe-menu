import React from 'react';

function MenuItem(props) {
  return (
    <div>
      <article className="menu-item">
        <div className="item-image-container">
          <img src={props.image} alt={props.alt} loading="lazy" />
        </div>
        <div className="item-content">
          <div className="title-price">
            <h3>{props.name}</h3>
            <span className="price">{props.price}</span>
          </div>
          <p className="description">{props.description}</p>
        </div>
      </article>
    </div>
  )
}

export default MenuItem;
