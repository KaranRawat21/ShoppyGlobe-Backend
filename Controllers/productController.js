import Product from "../Models/product.js";

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    if (!products || products.length === 0) return res.status(400).json({
      success: false,
      message: "No products found!",
      data: null
    })

    res.status(200).json({
      success: true,
      message: "All products loaded!",
      data: { products }
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Server error",
      data: null
    })
  }
};

export const getProductData = async (req, res) => {
  try {
    const productID = req.params.id;
    const SelectedProduct = await Product.findOne({ _id: productID });

    if (!SelectedProduct) return res.status(404).json({
      success: false,
      message: "Product not found!",
      data: null
    })

    res.status(200).json({
      success: true,
      message: "Product details loaded!",
      data: { product: SelectedProduct }
    })

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Server error",
      data: null
    })
  }
}
