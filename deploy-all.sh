#!/bin/bash
set -e

echo "🚀 Deploying ShopTok to AWS..."
echo ""

# Deploy Frontend
echo "1️⃣ Deploying Frontend..."
cd ~/Desktop/ShopTok/frontend
npm run build

BUCKET_NAME="shoptok-frontend-$(date +%s)"
echo "Creating bucket: $BUCKET_NAME"

aws s3 mb s3://$BUCKET_NAME --region us-east-1
aws s3 website s3://$BUCKET_NAME --index-document index.html --error-document index.html

aws s3api put-public-access-block \
  --bucket $BUCKET_NAME \
  --public-access-block-configuration \
  "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false"

cat > /tmp/policy.json << EOF
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::$BUCKET_NAME/*"
  }]
}
EOF

aws s3api put-bucket-policy --bucket $BUCKET_NAME --policy file:///tmp/policy.json
aws s3 sync dist/ s3://$BUCKET_NAME --delete

FRONTEND_URL="http://$BUCKET_NAME.s3-website-us-east-1.amazonaws.com"
echo "✅ Frontend deployed: $FRONTEND_URL"
echo ""

# Deploy Backend
echo "2️⃣ Deploying Backend..."
cd ~/Desktop/ShopTok/backend
npm run build

# Install EB CLI if needed
if ! command -v eb &> /dev/null; then
    echo "Installing EB CLI..."
    pip3 install awsebcli --upgrade --user
fi

# Initialize and deploy
eb init -p node.js-18 shoptok-backend --region us-east-1 || true
eb create shoptok-backend-prod \
  --elb-type application \
  --envvars NODE_ENV=production,PORT=8080,JWT_SECRET=change-me,JWT_REFRESH_SECRET=change-me,CORS_ORIGIN=$FRONTEND_URL \
  || eb deploy shoptok-backend-prod

BACKEND_URL=$(eb status | grep "CNAME" | awk '{print $2}')
echo "✅ Backend deployed: http://$BACKEND_URL"
echo ""

# Summary
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎉 DEPLOYMENT COMPLETE!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Frontend: $FRONTEND_URL"
echo "Backend:  http://$BACKEND_URL"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
