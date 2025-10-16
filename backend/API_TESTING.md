# 🧪 ShopTok API Testing Guide

## Base URL: http://localhost:3001

---

## 🔐 Authentication

### Register
```bash
curl -X POST http://localhost:3001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### Login
```bash
curl -X POST http://localhost:3001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Copy the `accessToken` from the response!**

---

## 📦 Products

### Get All Products
```bash
curl http://localhost:3001/api/v1/products
```

### Create Product (requires auth + seller role)
```bash
curl -X POST http://localhost:3001/api/v1/products \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wireless Headphones",
    "description": "High-quality wireless headphones with noise cancellation",
    "price": 99.99,
    "category": "Electronics",
    "brand": "AudioTech",
    "stock": 50,
    "sku": "AUD-WH-001"
  }'
```

---

## 🛒 Cart

### Get Cart
```bash
curl http://localhost:3001/api/v1/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Add to Cart
```bash
curl -X POST http://localhost:3001/api/v1/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "PRODUCT_ID_HERE",
    "quantity": 2
  }'
```

---

## 📋 Orders

### Create Order
```bash
curl -X POST http://localhost:3001/api/v1/orders \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "shippingAddress": {
      "street": "123 Main St",
      "city": "San Francisco",
      "state": "CA",
      "zip": "94102",
      "country": "USA"
    },
    "paymentMethod": "credit_card"
  }'
```

### Get My Orders
```bash
curl http://localhost:3001/api/v1/orders \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## ⭐ Reviews

### Create Review
```bash
curl -X POST http://localhost:3001/api/v1/reviews \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "PRODUCT_ID_HERE",
    "rating": 5,
    "title": "Excellent product!",
    "comment": "These headphones are amazing. Great sound quality and comfortable."
  }'
```

### Get Product Reviews
```bash
curl http://localhost:3001/api/v1/reviews/product/PRODUCT_ID_HERE
```

---

## 🎯 Testing Workflow

1. Register a user
2. Login and copy token
3. Create a product (change user role to 'seller' in database first)
4. Add product to cart
5. Create an order
6. Add a review

