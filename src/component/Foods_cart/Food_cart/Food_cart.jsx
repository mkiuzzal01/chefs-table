import { MdAccessTime } from "react-icons/md";
import { FaFire } from "react-icons/fa";
import PropTypes from "prop-types";

const Foot_cart = ({food,wantToCook}) => {
  const {calories,ingredients,preparing_time,recipe_image,recipe_name,short_description} = food;
  const items =  ingredients.slice(0,3);
  return (
    <div className="m-3">
      <div className="card bg-base-100 shadow-xl">
        <figure className="p-6 pt-10">
          <img
            src={recipe_image}
            alt={recipe_name}
            className="rounded-xl w-50"
          />
        </figure>
      </div>
    </div>
  );
};

export default Foot_cart;