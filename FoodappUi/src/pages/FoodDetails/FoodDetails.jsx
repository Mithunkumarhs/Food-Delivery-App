import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchFoodDetails } from '../../Service/foodService';
import { toast } from 'react-toastify';
import { StoreContext } from '../../context/StoreContext';

const FoodDetails = () => {
    const { id } = useParams();
    const foodId = id && !isNaN(id) ? Number(id) : null;
    console.log("Fetching food details for ID:", foodId);
    const {increaseQty} = useContext(StoreContext);

    const [data, setData] = useState({});

    useEffect(() => {
        const loadFoodDetails = async () => {
            if (!foodId) {
                console.warn("Invalid food ID:", id);
                return;
            }
    
            try {
                const foodData = await fetchFoodDetails(foodId);  
                setData(foodData);  
            } catch (error) {
                toast.error("Error displaying the food details");
            }
        };
    
        loadFoodDetails();
    }, [foodId]);

    const addToCart = () => {
        increaseQty(data.id);
        Navigate("/cart");
    }


    return (
        <section className="py-5">
            <div className="container px-4 px-lg-5 my-5">
                <div className="row gx-4 gx-lg-5 align-items-center">
                    <div className="col-md-6">
                        <img 
                            className="card-img-top mb-5 mb-md-0" 
                            src={data.imageUrl || "https://dummyimage.com/600x700/dee2e6/6c757d.jpg"} 
                            alt={data.name || "Food Item"} 
                        />
                    </div>
                    <div className="col-md-6">
                        <div className="fs-6 mb-1">Category: <span className='badge text-bg-warning'>{data.category}</span></div>
                        <h1 className="display-5 fw-bolder">{data.name || "Food Item"}</h1>
                        <div className="fs-5 mb-2">
                            {data.originalPrice && <span className="text-decoration-line-through">${data.originalPrice}</span>}
                            <span>&#8377;{data.price}.00</span>
                        </div>
                        <p className="lead">{data.description}</p>
                        <div className="d-flex">
                            <input className="form-control text-center me-3" id="inputQuantity" type="number" defaultValue="1" style={{ maxWidth: "3rem" }} />
                            <button className="btn btn-outline-dark flex-shrink-0" type="button" onClick={addToCart}>
                                <i className="bi-cart-fill me-1"></i>
                                Add to cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FoodDetails;
