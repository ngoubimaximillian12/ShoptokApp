import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { body } from 'express-validator';
import Review from '../models/Review';
import Product from '../models/Product';
import User from '../models/User';

// Validation
export const createReviewValidation = [
  body('productId').isUUID().withMessage('Valid product ID required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').trim().isLength({ min: 10 }).withMessage('Comment must be at least 10 characters'),
];

// Get product reviews
export const getProductReviews = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { productId } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: reviews } = await Review.findAndCountAll({
      where: { productId },
      limit,
      offset,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username', 'avatar'],
        },
      ],
    });

    res.status(200).json({
      status: 'success',
      data: {
        reviews,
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
      message: 'Failed to get reviews',
      error: error.message,
    });
  }
};

// Create review
export const createReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { productId, rating, title, comment } = req.body;

    // Check if product exists
    const product = await Product.findByPk(productId);
    if (!product) {
      res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
      return;
    }

    // Check if user already reviewed
    const existingReview = await Review.findOne({
      where: { userId: req.user.id, productId },
    });

    if (existingReview) {
      res.status(400).json({
        status: 'error',
        message: 'You have already reviewed this product',
      });
      return;
    }

    // Create review
    const review = await Review.create({
      userId: req.user.id,
      productId,
      rating,
      title,
      comment,
      verified: true,
      helpful: 0, // In production, check if user purchased
    });

    // Update product rating
    const allReviews = await Review.findAll({ where: { productId } });
    const avgRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    await product.update({
      rating: avgRating,
      reviewCount: allReviews.length,
    });

    res.status(201).json({
      status: 'success',
      message: 'Review created successfully',
      data: { review },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to create review',
      error: error.message,
    });
  }
};

// Update review
export const updateReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { rating, title, comment } = req.body;

    const review = await Review.findOne({
      where: { id, userId: req.user.id },
    });

    if (!review) {
      res.status(404).json({
        status: 'error',
        message: 'Review not found',
      });
      return;
    }

    await review.update({
      rating: rating || review.rating,
      title: title || review.title,
      comment: comment || review.comment,
    });

    // Recalculate product rating
    const product = await Product.findByPk(review.productId);
    if (product) {
      const allReviews = await Review.findAll({ where: { productId: review.productId } });
      const avgRating =
        allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

      await product.update({ rating: avgRating });
    }

    res.status(200).json({
      status: 'success',
      message: 'Review updated successfully',
      data: { review },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to update review',
      error: error.message,
    });
  }
};

// Delete review
export const deleteReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const review = await Review.findOne({
      where: { id, userId: req.user.id },
    });

    if (!review) {
      res.status(404).json({
        status: 'error',
        message: 'Review not found',
      });
      return;
    }

    const productId = review.productId;
    await review.destroy();

    // Recalculate product rating
    const product = await Product.findByPk(productId);
    if (product) {
      const allReviews = await Review.findAll({ where: { productId } });
      const avgRating = allReviews.length > 0
        ? allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
        : 0;

      await product.update({
        rating: avgRating,
        reviewCount: allReviews.length,
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Review deleted successfully',
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to delete review',
      error: error.message,
    });
  }
};

// Mark review as helpful
export const markHelpful = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const review = await Review.findByPk(id);

    if (!review) {
      res.status(404).json({
        status: 'error',
        message: 'Review not found',
      });
      return;
    }

    await review.update({
      helpful: review.helpful + 1,
    });

    res.status(200).json({
      status: 'success',
      message: 'Marked as helpful',
      data: { review },
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to mark review as helpful',
      error: error.message,
    });
  }
};
