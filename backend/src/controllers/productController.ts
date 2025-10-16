import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { body } from 'express-validator';
import Product from '../models/Product';

// Validation
export const createProductValidation = [
  body('name').trim().isLength({ min: 3, max: 255 }).withMessage('Name must be 3-255 characters'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').notEmpty().withMessage('Category is required'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
];

// Get all products
export const getAllProducts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const offset = (page - 1) * limit;
    const category = req.query.category as string;
    const search = req.query.search as string;

    const where: any = { status: 'active' };
    
    if (category) {
      where.category = category;
    }

    if (search) {
      where.name = { [require('sequelize').Op.like]: `%${search}%` };
    }

    const { count, rows: products } = await Product.findAndCountAll({
      where,
      limit,
      offset,
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({
      status: 'success',
      data: {
        products,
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
      message: 'Failed to get products',
      error: error.message,
    });
  }
};

// Get single product
export const getProduct = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
      return;
    }

    res.status(200).json({
      status: 'success',
      data: { product },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to get product',
      error: error.message,
    });
  }
};

// Create product
export const createProduct = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, description, price, compareAtPrice, category, brand, stock, sku, tags } = req.body;
    
    const images = req.files ? (req.files as Express.Multer.File[]).map(file => `/uploads/products/${file.filename}`) : [];

    const product = await Product.create({
      sellerId: req.user.id,
      name,
      description,
      price,
      compareAtPrice,
      category,
      brand,
      images,
      stock,
      sku,
      tags: tags ? JSON.parse(tags) : [],
      status: 'active',
      rating: 0,
      reviewCount: 0,
    });

    res.status(201).json({
      status: 'success',
      message: 'Product created successfully',
      data: { product },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to create product',
      error: error.message,
    });
  }
};

// Update product
export const updateProduct = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, description, price, compareAtPrice, category, brand, stock, status } = req.body;

    const product = await Product.findByPk(id);

    if (!product) {
      res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
      return;
    }

    // Check if user owns the product or is admin
    if (product.sellerId !== req.user.id && req.user.role !== 'admin') {
      res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this product',
      });
      return;
    }

    await product.update({
      name: name || product.name,
      description: description || product.description,
      price: price || product.price,
      compareAtPrice: compareAtPrice !== undefined ? compareAtPrice : product.compareAtPrice,
      category: category || product.category,
      brand: brand || product.brand,
      stock: stock !== undefined ? stock : product.stock,
      status: status || product.status,
    });

    res.status(200).json({
      status: 'success',
      message: 'Product updated successfully',
      data: { product },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to update product',
      error: error.message,
    });
  }
};

// Delete product
export const deleteProduct = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
      return;
    }

    if (product.sellerId !== req.user.id && req.user.role !== 'admin') {
      res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this product',
      });
      return;
    }

    await product.destroy();

    res.status(200).json({
      status: 'success',
      message: 'Product deleted successfully',
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to delete product',
      error: error.message,
    });
  }
};
