#!/bin/bash
set -e

echo "🚀 Creating Complete ShopTok Project Structure..."

# =====================================
# ROOT LEVEL FILES & DIRECTORIES
# =====================================
echo "📁 Creating root structure..."

touch README.md
touch .gitignore
touch .editorconfig
touch .prettierrc
touch .eslintrc.js
touch docker-compose.yml
touch docker-compose.prod.yml
touch Makefile
touch CONTRIBUTING.md
touch LICENSE
touch CHANGELOG.md

mkdir -p scripts
mkdir -p docs
mkdir -p .github/workflows
mkdir -p k8s
mkdir -p terraform
mkdir -p monitoring

# =====================================
# BACKEND STRUCTURE (Microservices)
# =====================================
echo "🔧 Creating backend microservices structure..."

mkdir -p backend

# API Gateway
mkdir -p backend/api-gateway/{src,test}
mkdir -p backend/api-gateway/src/{config,common,guards,interceptors,filters,decorators,middlewares}

# User Service
mkdir -p backend/services/user-service/{src,test}
mkdir -p backend/services/user-service/src/{modules,config,common,database}
mkdir -p backend/services/user-service/src/modules/{auth,users,profile,followers}
mkdir -p backend/services/user-service/src/modules/auth/{dto,entities,controllers,services,strategies}
mkdir -p backend/services/user-service/src/modules/users/{dto,entities,controllers,services,repositories}
mkdir -p backend/services/user-service/src/modules/profile/{dto,entities,controllers,services}
mkdir -p backend/services/user-service/src/modules/followers/{dto,entities,controllers,services}
mkdir -p backend/services/user-service/src/database/{migrations,seeds,entities}

# Video Service
mkdir -p backend/services/video-service/{src,test}
mkdir -p backend/services/video-service/src/{modules,config,common,database}
mkdir -p backend/services/video-service/src/modules/{videos,comments,likes,shares,processing}
mkdir -p backend/services/video-service/src/modules/videos/{dto,entities,controllers,services,repositories}
mkdir -p backend/services/video-service/src/modules/comments/{dto,entities,controllers,services}
mkdir -p backend/services/video-service/src/modules/likes/{dto,entities,controllers,services}
mkdir -p backend/services/video-service/src/modules/processing/{queue,workers,transcoding}
mkdir -p backend/services/video-service/src/database/{migrations,seeds,entities}

# Product Service
mkdir -p backend/services/product-service/{src,test}
mkdir -p backend/services/product-service/src/{modules,config,common,database}
mkdir -p backend/services/product-service/src/modules/{products,categories,inventory,reviews,search}
mkdir -p backend/services/product-service/src/modules/products/{dto,entities,controllers,services,repositories}
mkdir -p backend/services/product-service/src/modules/categories/{dto,entities,controllers,services}
mkdir -p backend/services/product-service/src/modules/inventory/{dto,entities,controllers,services}
mkdir -p backend/services/product-service/src/modules/reviews/{dto,entities,controllers,services}
mkdir -p backend/services/product-service/src/modules/search/{controllers,services}
mkdir -p backend/services/product-service/src/database/{migrations,seeds,entities}

# Order Service
mkdir -p backend/services/order-service/{src,test}
mkdir -p backend/services/order-service/src/{modules,config,common,database}
mkdir -p backend/services/order-service/src/modules/{orders,cart,checkout,shipping,tracking}
mkdir -p backend/services/order-service/src/modules/orders/{dto,entities,controllers,services,repositories}
mkdir -p backend/services/order-service/src/modules/cart/{dto,entities,controllers,services}
mkdir -p backend/services/order-service/src/modules/checkout/{dto,controllers,services}
mkdir -p backend/services/order-service/src/modules/shipping/{dto,entities,controllers,services}
mkdir -p backend/services/order-service/src/database/{migrations,seeds,entities}

# Payment Service
mkdir -p backend/services/payment-service/{src,test}
mkdir -p backend/services/payment-service/src/{modules,config,common,database}
mkdir -p backend/services/payment-service/src/modules/{payments,stripe,paypal,refunds,wallet}
mkdir -p backend/services/payment-service/src/modules/payments/{dto,entities,controllers,services}
mkdir -p backend/services/payment-service/src/modules/stripe/{services,webhooks}
mkdir -p backend/services/payment-service/src/modules/paypal/{services,webhooks}
mkdir -p backend/services/payment-service/src/modules/refunds/{dto,entities,controllers,services}
mkdir -p backend/services/payment-service/src/modules/wallet/{dto,entities,controllers,services}
mkdir -p backend/services/payment-service/src/database/{migrations,seeds,entities}

# Notification Service
mkdir -p backend/services/notification-service/{src,test}
mkdir -p backend/services/notification-service/src/{modules,config,common}
mkdir -p backend/services/notification-service/src/modules/{notifications,email,sms,push,websocket}
mkdir -p backend/services/notification-service/src/modules/notifications/{dto,entities,controllers,services}
mkdir -p backend/services/notification-service/src/modules/email/{templates,services}
mkdir -p backend/services/notification-service/src/modules/sms/services
mkdir -p backend/services/notification-service/src/modules/push/services
mkdir -p backend/services/notification-service/src/modules/websocket/{gateways,services}

# Streaming Service
mkdir -p backend/services/streaming-service/{src,test}
mkdir -p backend/services/streaming-service/src/{modules,config,common,database}
mkdir -p backend/services/streaming-service/src/modules/{live,chat,viewers,recordings}
mkdir -p backend/services/streaming-service/src/modules/live/{dto,entities,controllers,services,gateways}
mkdir -p backend/services/streaming-service/src/modules/chat/{dto,entities,gateways,services}
mkdir -p backend/services/streaming-service/src/modules/viewers/{dto,services}
mkdir -p backend/services/streaming-service/src/modules/recordings/{dto,entities,controllers,services}
mkdir -p backend/services/streaming-service/src/database/{migrations,seeds,entities}

# Analytics Service
mkdir -p backend/services/analytics-service/{src,test}
mkdir -p backend/services/analytics-service/src/{modules,config,common,database}
mkdir -p backend/services/analytics-service/src/modules/{events,reports,dashboards,metrics}
mkdir -p backend/services/analytics-service/src/modules/events/{dto,entities,controllers,services,processors}
mkdir -p backend/services/analytics-service/src/modules/reports/{dto,controllers,services,generators}
mkdir -p backend/services/analytics-service/src/modules/dashboards/{dto,controllers,services}
mkdir -p backend/services/analytics-service/src/modules/metrics/{collectors,aggregators}
mkdir -p backend/services/analytics-service/src/database/{migrations,seeds,entities}

# Recommendation Service
mkdir -p backend/services/recommendation-service/{src,test}
mkdir -p backend/services/recommendation-service/src/{modules,config,common}
mkdir -p backend/services/recommendation-service/src/modules/{recommendations,ml-connector,feed,personalization}
mkdir -p backend/services/recommendation-service/src/modules/recommendations/{dto,controllers,services}
mkdir -p backend/services/recommendation-service/src/modules/ml-connector/services
mkdir -p backend/services/recommendation-service/src/modules/feed/{dto,controllers,services}
mkdir -p backend/services/recommendation-service/src/modules/personalization/{dto,services}

# Moderation Service
mkdir -p backend/services/moderation-service/{src,test}
mkdir -p backend/services/moderation-service/src/{modules,config,common,database}
mkdir -p backend/services/moderation-service/src/modules/{content,reports,queue,auto-moderation}
mkdir -p backend/services/moderation-service/src/modules/content/{dto,entities,controllers,services}
mkdir -p backend/services/moderation-service/src/modules/reports/{dto,entities,controllers,services}
mkdir -p backend/services/moderation-service/src/modules/queue/{processors,workers}
mkdir -p backend/services/moderation-service/src/modules/auto-moderation/{ai-models,services}
mkdir -p backend/services/moderation-service/src/database/{migrations,seeds,entities}

# Gamification Service
mkdir -p backend/services/gamification-service/{src,test}
mkdir -p backend/services/gamification-service/src/{modules,config,common,database}
mkdir -p backend/services/gamification-service/src/modules/{points,badges,leaderboards,challenges,rewards}
mkdir -p backend/services/gamification-service/src/modules/points/{dto,entities,controllers,services}
mkdir -p backend/services/gamification-service/src/modules/badges/{dto,entities,controllers,services}
mkdir -p backend/services/gamification-service/src/modules/leaderboards/{dto,entities,controllers,services}
mkdir -p backend/services/gamification-service/src/modules/challenges/{dto,entities,controllers,services}
mkdir -p backend/services/gamification-service/src/modules/rewards/{dto,entities,controllers,services}
mkdir -p backend/services/gamification-service/src/database/{migrations,seeds,entities}

# Search Service
mkdir -p backend/services/search-service/{src,test}
mkdir -p backend/services/search-service/src/{modules,config,common}
mkdir -p backend/services/search-service/src/modules/{search,indexing,suggestions}
mkdir -p backend/services/search-service/src/modules/search/{dto,controllers,services}
mkdir -p backend/services/search-service/src/modules/indexing/{workers,services}
mkdir -p backend/services/search-service/src/modules/suggestions/{dto,services}

# Shared Libraries
mkdir -p backend/shared/common/{dto,interfaces,types,utils,constants,decorators,guards,interceptors,filters}
mkdir -p backend/shared/database/{config,base}
mkdir -p backend/shared/messaging/{rabbitmq,events}
mkdir -p backend/shared/storage/{s3,local}
mkdir -p backend/shared/cache/{redis}

# =====================================
# FRONTEND STRUCTURE (React)
# =====================================
echo "🎨 Creating frontend structure..."

mkdir -p frontend/{public,src}
mkdir -p frontend/public/{images,videos,icons}
mkdir -p frontend/src/{components,pages,layouts,hooks,services,utils,store,types,styles,assets,config}

# Components
mkdir -p frontend/src/components/{common,video,product,user,shopping,social,live,gamification,moderation}
mkdir -p frontend/src/components/common/{Button,Input,Modal,Card,Avatar,Loader,Dropdown,Toast,Tooltip}
mkdir -p frontend/src/components/video/{VideoFeed,VideoPlayer,VideoUpload,VideoEditor,VideoCard,CommentSection}
mkdir -p frontend/src/components/product/{ProductCard,ProductList,ProductDetail,ProductSearch,CategoryFilter}
mkdir -p frontend/src/components/shopping/{Cart,Checkout,OrderSummary,PaymentForm,ShippingForm,OrderHistory}
mkdir -p frontend/src/components/user/{Profile,EditProfile,FollowersList,Settings,Notifications}
mkdir -p frontend/src/components/social/{Feed,Post,Comment,Share,Like,Follow}
mkdir -p frontend/src/components/live/{LiveStream,LiveChat,LiveProducts,ViewersList,StreamControls}
mkdir -p frontend/src/components/gamification/{PointsDisplay,Badges,Leaderboard,Challenges,Rewards}

# Pages
mkdir -p frontend/src/pages/{Home,Auth,Video,Product,Profile,Shopping,Live,Admin,Seller,Search}
mkdir -p frontend/src/pages/Auth/{Login,Register,ForgotPassword,VerifyEmail}
mkdir -p frontend/src/pages/Video/{Feed,Upload,Edit,Watch}
mkdir -p frontend/src/pages/Product/{Browse,Detail,Search}
mkdir -p frontend/src/pages/Shopping/{Cart,Checkout,Orders,Tracking}
mkdir -p frontend/src/pages/Profile/{UserProfile,EditProfile,Followers,Following,Settings}
mkdir -p frontend/src/pages/Live/{Browse,Watch,Create}
mkdir -p frontend/src/pages/Admin/{Dashboard,Users,Content,Products,Orders,Analytics,Moderation}
mkdir -p frontend/src/pages/Seller/{Dashboard,Products,Orders,Analytics,Settings}

# Layouts
mkdir -p frontend/src/layouts/{MainLayout,AuthLayout,AdminLayout,SellerLayout}

# Hooks
mkdir -p frontend/src/hooks/{useAuth,useVideo,useProduct,useCart,useSocket,useInfiniteScroll}

# Services (API)
mkdir -p frontend/src/services/{api,auth,video,product,user,order,payment,live,analytics}

# Store (State Management)
mkdir -p frontend/src/store/{slices,middlewares}
mkdir -p frontend/src/store/slices/{auth,user,video,product,cart,notification,gamification}

# Styles
mkdir -p frontend/src/styles/{themes,animations,mixins}

# =====================================
# MOBILE APP STRUCTURE (React Native)
# =====================================
echo "📱 Creating mobile app structure..."

mkdir -p mobile/{android,ios,src}
mkdir -p mobile/src/{components,screens,navigation,hooks,services,store,utils,types,assets,config}

# Components
mkdir -p mobile/src/components/{common,video,product,user,shopping,social,live}
mkdir -p mobile/src/components/common/{Button,Input,Modal,Card,Avatar,Loader,BottomSheet,TabBar}
mkdir -p mobile/src/components/video/{VideoFeed,VideoPlayer,VideoRecorder,VideoEditor,VideoCard}
mkdir -p mobile/src/components/product/{ProductCard,ProductList,ProductDetail,ProductCarousel}
mkdir -p mobile/src/components/shopping/{Cart,Checkout,OrderCard,PaymentMethods}
mkdir -p mobile/src/components/user/{Profile,ProfileHeader,FollowButton,Stats}
mkdir -p mobile/src/components/social/{CommentSheet,ShareSheet,LikeAnimation}
mkdir -p mobile/src/components/live/{LiveStream,LiveChat,LiveProducts}

# Screens
mkdir -p mobile/src/screens/{Auth,Home,Video,Product,Profile,Shopping,Live,Search,Notifications}
mkdir -p mobile/src/screens/Auth/{Login,Register,Onboarding}
mkdir -p mobile/src/screens/Video/{Feed,Upload,Watch,Edit}
mkdir -p mobile/src/screens/Product/{Browse,Detail,Search}
mkdir -p mobile/src/screens/Shopping/{Cart,Checkout,Orders,Tracking}
mkdir -p mobile/src/screens/Profile/{UserProfile,EditProfile,Settings,Wallet}
mkdir -p mobile/src/screens/Live/{Browse,Watch,Stream}

# Navigation
mkdir -p mobile/src/navigation/{stacks,tabs}

# Services
mkdir -p mobile/src/services/{api,auth,video,product,camera,notifications,analytics}

# Store
mkdir -p mobile/src/store/{slices,middlewares}

# Assets
mkdir -p mobile/src/assets/{images,videos,fonts,animations}

# =====================================
# ML/AI SERVICES STRUCTURE (Python)
# =====================================
echo "🤖 Creating ML/AI services structure..."

mkdir -p ml-services/{recommendation-engine,video-analysis,moderation-ai,search-ranking}

# Recommendation Engine
mkdir -p ml-services/recommendation-engine/{src,models,data,notebooks,tests}
mkdir -p ml-services/recommendation-engine/src/{api,training,inference,preprocessing,features}
mkdir -p ml-services/recommendation-engine/models/{saved_models,checkpoints}
mkdir -p ml-services/recommendation-engine/data/{raw,processed,features}

# Video Analysis
mkdir -p ml-services/video-analysis/{src,models,data,notebooks,tests}
mkdir -p ml-services/video-analysis/src/{api,processing,detection,classification}
mkdir -p ml-services/video-analysis/models/{object_detection,scene_classification,nsfw_detection}

# Moderation AI
mkdir -p ml-services/moderation-ai/{src,models,data,notebooks,tests}
mkdir -p ml-services/moderation-ai/src/{api,text_moderation,image_moderation,video_moderation}
mkdir -p ml-services/moderation-ai/models/{text_classifier,image_classifier,hate_speech}

# Search Ranking
mkdir -p ml-services/search-ranking/{src,models,data,notebooks,tests}
mkdir -p ml-services/search-ranking/src/{api,ranking,embedding,reranking}
mkdir -p ml-services/search-ranking/models/{query_encoder,product_encoder}

# Shared ML utilities
mkdir -p ml-services/shared/{utils,models,data_loaders,metrics}

# =====================================
# ADMIN PANEL STRUCTURE
# =====================================
echo "👨‍💼 Creating admin panel structure..."

mkdir -p admin-panel/{public,src}
mkdir -p admin-panel/src/{components,pages,layouts,hooks,services,utils,store,types,styles}

# Components
mkdir -p admin-panel/src/components/{common,dashboard,users,content,products,orders,analytics,charts}
mkdir -p admin-panel/src/components/dashboard/{KPICard,RevenueChart,UserGrowth,ActivityFeed}
mkdir -p admin-panel/src/components/users/{UserTable,UserDetail,UserActions,BanModal}
mkdir -p admin-panel/src/components/content/{ContentQueue,VideoReview,CommentModeration}
mkdir -p admin-panel/src/components/products/{ProductTable,ProductApproval,CategoryManager}
mkdir -p admin-panel/src/components/orders/{OrderTable,OrderDetail,RefundModal}
mkdir -p admin-panel/src/components/analytics/{MetricsGrid,CustomReports,ExportData}

# Pages
mkdir -p admin-panel/src/pages/{Dashboard,Users,Content,Products,Orders,Analytics,Settings,Reports,Moderation}

# =====================================
# INFRASTRUCTURE & DEVOPS
# =====================================
echo "🏗️ Creating infrastructure structure..."

mkdir -p k8s/{base,overlays,namespaces}
mkdir -p k8s/base/{api-gateway,services,databases,monitoring,ingress}
mkdir -p k8s/overlays/{development,staging,production}

mkdir -p terraform/{modules,environments}
mkdir -p terraform/modules/{vpc,eks,rds,elasticache,s3,cloudfront,ses}
mkdir -p terraform/environments/{dev,staging,prod}

mkdir -p monitoring/{prometheus,grafana,elk}
mkdir -p monitoring/prometheus/rules
mkdir -p monitoring/grafana/dashboards
mkdir -p monitoring/elk/{elasticsearch,logstash,kibana}

mkdir -p .github/workflows
mkdir -p scripts/{build,deploy,test,migration,seed}

# =====================================
# DOCUMENTATION
# =====================================
echo "📚 Creating documentation structure..."

mkdir -p docs/{api,architecture,deployment,guides,contributing}
mkdir -p docs/api/{openapi,postman}
mkdir -p docs/architecture/{diagrams,decisions}
mkdir -p docs/deployment/{docker,kubernetes,aws}
mkdir -p docs/guides/{frontend,backend,mobile,ml}

# =====================================
# TESTING
# =====================================
echo "🧪 Creating testing structure..."

mkdir -p tests/{e2e,integration,load,security}
mkdir -p tests/e2e/{frontend,mobile,api}
mkdir -p tests/integration/{services,database}
mkdir -p tests/load/{scenarios,results}
mkdir -p tests/security/{scan-results,reports}

# =====================================
# SCRIPTS
# =====================================
echo "📜 Creating scripts..."

touch scripts/init-multiple-databases.sh
touch scripts/setup-dev.sh
touch scripts/seed-data.sh
touch scripts/build-all.sh
touch scripts/test-all.sh
touch scripts/deploy.sh
touch scripts/backup-db.sh
touch scripts/restore-db.sh
touch scripts/generate-ssl.sh
touch scripts/start-services.sh
touch scripts/stop-services.sh

chmod +x scripts/*.sh

# =====================================
# CONFIGURATION FILES
# =====================================
echo "⚙️ Creating configuration files..."

# Backend services
for service in user-service video-service product-service order-service payment-service notification-service streaming-service analytics-service recommendation-service moderation-service gamification-service search-service; do
  touch backend/services/$service/package.json
  touch backend/services/$service/tsconfig.json
  touch backend/services/$service/.env.example
  touch backend/services/$service/Dockerfile
  touch backend/services/$service/.dockerignore
  touch backend/services/$service/nest-cli.json
  touch backend/services/$service/README.md
done

# API Gateway
touch backend/api-gateway/package.json
touch backend/api-gateway/tsconfig.json
touch backend/api-gateway/.env.example
touch backend/api-gateway/Dockerfile
touch backend/api-gateway/.dockerignore
touch backend/api-gateway/nest-cli.json

# Frontend
touch frontend/package.json
touch frontend/tsconfig.json
touch frontend/.env.example
touch frontend/Dockerfile
touch frontend/.dockerignore
touch frontend/vite.config.ts
touch frontend/tailwind.config.js
touch frontend/postcss.config.js
touch frontend/index.html

# Mobile
touch mobile/package.json
touch mobile/tsconfig.json
touch mobile/.env.example
touch mobile/app.json
touch mobile/babel.config.js
touch mobile/metro.config.js
touch mobile/index.js

# Admin Panel
touch admin-panel/package.json
touch admin-panel/tsconfig.json
touch admin-panel/.env.example
touch admin-panel/Dockerfile
touch admin-panel/vite.config.ts
touch admin-panel/tailwind.config.js

# ML Services
for service in recommendation-engine video-analysis moderation-ai search-ranking; do
  touch ml-services/$service/requirements.txt
  touch ml-services/$service/setup.py
  touch ml-services/$service/Dockerfile
  touch ml-services/$service/.env.example
  touch ml-services/$service/config.yaml
  touch ml-services/$service/README.md
done

# Create placeholder files to preserve empty directories
find . -type d -empty -exec touch {}/.gitkeep \;

echo ""
echo "✅ ShopTok project structure created successfully!"
echo ""
echo "📊 Summary:"
echo "  - Backend Services: 13 microservices"
echo "  - Frontend: React web application"
echo "  - Mobile: React Native app"
echo "  - Admin Panel: React admin dashboard"
echo "  - ML Services: 4 AI/ML services"
echo "  - Infrastructure: Docker, K8s, Terraform"
echo ""
