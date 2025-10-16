import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import CartItem from '../models/Cart';
import Product from '../models/Product';

export const getCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const cartItems = await CartItem.findAll({
      where: { userId: req.user.id },
    });

    let total = 0;
    const items = await Promise.all(
      cartItems.map(async (item) => {
        const product = await Product.findByPk(item.productId);
        if (product) {
          total += parseFloat(product.price.toString()) * item.quantity;
        }
        return {
          id: item.id,
          product,
          quantity: item.quantity,
        };
      })
    );

    res.status(200).json({
      status: 'success',
      data: {
        items,
        total: total.toFixed(2),
      },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to get cart',
      error: error.message,
    });
  }
};

export const addToCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findByPk(productId);
    if (!product) {
      res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
      return;
    }

    if (product.stock < quantity) {
      res.status(400).json({
        status: 'error',
        message: 'Insufficient stock',
      });
      return;
    }

    const existingItem = await CartItem.findOne({
      where: { userId: req.user.id, productId },
    });

    if (existingItem) {
      await existingItem.update({
        quantity: existingItem.quantity + quantity,
      });

      res.status(200).json({
        status: 'success',
        message: 'Cart updated',
        data: { cartItem: existingItem },
      });
      return;
    }

    const cartItem = await CartItem.create({
      userId: req.user.id,
      productId,
      quantity,
    });

    res.status(201).json({
      status: 'success',
      message: 'Item added to cart',
      data: { cartItem },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to add to cart',
      error: error.message,
    });
  }
};

export const updateCartItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    const cartItem = await CartItem.findOne({
      where: { id, userId: req.user.id },
    });

    if (!cartItem) {
      res.status(404).json({
        status: 'error',
        message: 'Cart item not found',
      });
      return;
    }

    await cartItem.update({ quantity });

    res.status(200).json({
      status: 'success',
      message: 'Cart updated',
      data: { cartItem },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to update cart',
      error: error.message,
    });
  }
};

export const removeFromCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const cartItem = await CartItem.findOne({
      where: { id, userId: req.user.id },
    });

    if (!cartItem) {
      res.status(404).json({
        status: 'error',
        message: 'Cart item not found',
      });
      return;
    }

    await cartItem.destroy();

    res.status(200).json({
      status: 'success',
      message: 'Item removed from cart',
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to remove from cart',
      error: error.message,
    });
  }
};

export const clearCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await CartItem.destroy({
      where: { userId: req.user.id },
    });

    res.status(200).json({
      status: 'success',
      message: 'Cart cleared',
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to clear cart',
      error: error.message,
    });
  }
};
