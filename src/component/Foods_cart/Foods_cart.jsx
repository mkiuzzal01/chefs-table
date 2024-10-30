import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import Food_cart from '../Foods_cart/Food_cart/Food_cart';

const Foods_cart = ({wantToCook}) => {
    const [foods, setFoods] = useState([]);
    
    useEffect(()=>{
        fetch('Recipes.json')
        .then(Response=> Response.json())
        .then(data=> setFoods(data))
    },[])
    return (
        <div className='lg:w-3/4 grid grid-cols-1 lg:grid-cols-2'>
            {
        </div>
    );
};

export default Foods_cart;