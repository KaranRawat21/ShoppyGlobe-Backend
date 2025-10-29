import Cart from "../Models/cart.js";


//-----------------------Add product in cart------------------------
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.userId;

    if (!productId || !quantity || quantity <= 0 || isNaN(quantity)) return res.status(400).json({
      success: false,
      message: "Product ID and valid quantity are required.",
      data: null,
    })

    //check whether the product already in cart or not
    const existCart = await Cart.findOne({ userId, productId }).populate("productId");
    console.log(existCart)

    if (existCart) {
      existCart.quantity += parseInt(quantity);
      await existCart.save();

      return res.status(200).json({
        success: true,
        message: `Updated quantity by ${quantity}`,
        data: { cart: existCart }
      })
    }

    //adding new cart
    const newCartItem = await Cart.create({
      userId: userId,
      productId: productId,
      quantity: quantity
    });

    const populatedCartItem = await newCartItem.populate("productId");

    res.status(201).json({
      success: true,
      message: "Product added to cart successfully!",
      data: { cart: populatedCartItem }
    })

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Server error",
      data: null
    })
  }
};



//-----------------------Remove product from cart----------------------
export const removeFromCart = async (req, res) => {
  try {
    const { id: cartId } = req.params;
    if (!cartId) return res.status(400).json({
      success: false,
      message: "CartId is required!",
      data: null,
    })

    const deletedCart = await Cart.findByIdAndDelete(cartId);

    //when cart doesn't exist
    if (!deletedCart) return res.status(400).json({
      success: false,
      message: "Cart item not found!",
      data: null
    })

    res.status(200).json({
      success: true,
      message: "Product deleted from cart successfully!",
      data: { cart: deletedCart }
    })

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Server error",
      data: null
    })
  }
};


//---------------------------Increment quantity------------------------------
export const incrementQuantity = async (req, res) => {
  try {
    const { id: cartId } = req.params;
    if (!cartId) {
      return res.status(400).json({
        success: false,
        message: "Cart ID is required!",
        data: null
      });
    }

    //check whether cart exists
    const existCart = await Cart.findOne({ _id: cartId });
    if (!existCart) return res.status(400).json({
      success: false,
      message: "Cart Item do not exist!",
      data: null
    });

    existCart.quantity += 1;
    const updatedCart = await existCart.save();
    const populatedCartItem = await updatedCart.populate("productId");

    res.status(200).json({
      success: true,
      message: "Quantity incremented by 1",
      data: { cart: populatedCartItem }
    })


  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Server error",
      data: null
    })
  }
};



//---------------------------Decrement quantity------------------------------
export const decrementQuantity = async (req, res) => {
  try {
    const { id: cartId } = req.params;
    if (!cartId) {
      return res.status(400).json({
        success: false,
        message: "Cart ID is required!",
        data: null,
      });
    }

    //check whether cart exists
    const existCart = await Cart.findOne({ _id: cartId });
    if (!existCart) return res.status(400).json({
      success: false,
      message: "Cart Item do not exist!",
      data: null
    });

    //remove cart Item when quantity is less than one
    if (existCart.quantity <= 1) {
      await Cart.findByIdAndDelete(cartId);
      return res.status(200).json({
        success: true,
        message: "Cart item removed because quantity became 0",
        data: { cart: existCart }
      })
    }

    existCart.quantity -= 1;

    const updatedCart = await existCart.save();
    const populatedCartItem = await updatedCart.populate("productId");

    res.status(200).json({
      success: true,
      message: "Quantity decremented by 1",
      data: { cart: populatedCartItem }
    })


  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Server error",
      data: null
    })
  }
};



//---------------------fetch all cart Items------------------------
export const getAllCartItems = async (req, res) => {
  try {
    const userId = req.user.userId;

    const cartItems = await Cart.find({ userId }).populate("productId");

    res.status(200).json({
      success: true,
      message: cartItems.length > 0 ? "Cart items loaded!" : "Cart is empty.",
      data: { cart: cartItems || [] },
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Server error",
      data: null,
    });
  }
};



//---------------------remove all cart Items------------------------

export const removeAllCartItems = async (req, res) => {
  try {
    const userId = req.user.userId;
    if (!userId) return res.status(400).json({
      success: false,
      message: "Please provide valid user ID!",
      data: null
    })

    const cartItems = await Cart.deleteMany({ userId });

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      data: cartItems
    })

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Server error",
      data: null,
    });
  }
}