import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Order from '../models/Order';
import CartItem from '../models/Cart';
import Product from '../models/Product';

// Generate order number
const generateOrderNumber = (): string => {
  return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
};

// Create order from cart
export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    // Get cart items
    const cartItems = await CartItem.findAll({
      where: { userId: req.user.id },
    });

    if (cartItems.length === 0) {
      res.status(400).json({
        status: 'error',
        message: 'Cart is empty',
      });
      return;
    }

    // Calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of cartItems) {
      const product = await Product.findByPk(item.productId);
      if (!product) continue;

      // Check stock
      if (product.stock < item.quantity) {
        res.status(400).json({
          status: 'error',
          message: `Insufficient stock for ${product.name}`,
        });
        return;
      }

      const itemTotal = parseFloat(product.price.toString()) * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        total: itemTotal,
      });

      // Reduce stock
      await product.update({
        stock: product.stock - item.quantity,
      });
    }

    const shipping = 10; // Flat rate
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax + shipping;

    // Create order
    const order = await Order.create({
      userId: req.user.id,
      orderNumber: generateOrderNumber(),
      items: orderItems,
      subtotal,
      tax,
      shipping,
      total,
      shippingAddress,
      paymentMethod,
      status: 'pending',
      paymentStatus: 'pending',
    });

    // Clear cart
    await CartItem.destroy({
      where: { userId: req.user.id },
    });

    res.status(201).json({
      status: 'success',
      message: 'Order created successfully',
      data: { order },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to create order',
      error: error.message,
    });
  }
};

// Get user orders
export const getUserOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: orders } = await Order.findAndCountAll({
      where: { userId: req.user.id },
      limit,
      offset,
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({
      status: 'success',
      data: {
        orders,
        pagination: {
          total: count,
          page,
          pages: Math.ceil(count / limit),
        },
      },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to get orders',
      error: error.message,
    });
  }
};

// Get single order
export const getOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const order = await Order.findOne({
      where: { id, userId: req.user.id },
    });

    if (!order) {
      res.status(404).json({
        status: 'error',
        message: 'Order not found',
      });
      return;
    }

    res.status(200).json({
      status: 'success',
      data: { order },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to get order',
      error: error.message,
    });
  }
};

// Update order status (admin/seller only)
export const updateOrderStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, trackingNumber } = req.body;

    const order = await Order.findByPk(id);

    if (!order) {
      res.status(404).json({
        status: 'error',
        message: 'Order not found',
      });
      return;
    }

    await order.update({
      status: status || order.status,
      trackingNumber: trackingNumber || order.trackingNumber,
    });

    res.status(200).json({
      status: 'success',
      message: 'Order updated successfully',
      data: { order },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to update order',
      error: error.message,
    });
  }
};

// Cancel order
export const cancelOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const order = await Order.findOne({
      where: { id, userId: req.user.id },
    });

    if (!order) {
      res.status(404).json({
        status: 'error',
        message: 'Order not found',
      });
      return;
    }

    if (order.status !== 'pending' && order.status !== 'processing') {
      res.status(400).json({
        status: 'error',
        message: 'Order cannot be cancelled',
      });
      return;
    }

    await order.update({ status: 'cancelled' });

    // Restore stock
    for (const item of order.items) {
      const product = await Product.findByPk(item.productId);
      if (product) {
        await product.update({
          stock: product.stock + item.quantity,
        });
      }
    }

    res.status(200).json({
      status: 'success',
      message: 'Order cancelled successfully',
      data: { order },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to cancel order',
      error: error.message,
    });
  }
};
