
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, dispatch } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const increaseQuantity = (item) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: {
        id: item.id,
        quantity: item.quantity + 1,
      },
    });
  };

  const decreaseQuantity = (item) => {
    if (item.quantity > 1) {
      dispatch({
        type: "UPDATE_QUANTITY",
        payload: {
          id: item.id,
          quantity: item.quantity - 1,
        },
      });
    }
  };

  const removeProduct = (id) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: id,
    });
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-600">
          Your cart is empty!
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="border rounded-lg p-4 shadow-md flex flex-col md:flex-row items-center gap-4"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-32 h-32 object-contain"
                />

                <div className="flex-1">
                  <h2 className="text-xl font-bold">
                    {item.title}
                  </h2>

                  <p className="text-gray-600">
                    Price: ${item.price}
                  </p>

                  <p className="mt-2">
                    Quantity: {item.quantity}
                  </p>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => decreaseQuantity(item)}
                      className="bg-gray-300 px-3 py-1 rounded"
                    >
                      -
                    </button>

                    <button
                      onClick={() => increaseQuantity(item)}
                      className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeProduct(item.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <p className="font-bold">
                  Subtotal: ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-right mt-6">
            Total: ${totalPrice.toFixed(2)}
          </h2>
        </>
      )}
    </div>
  );
}

export default Cart;
