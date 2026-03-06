# 🪑 ComfortSeats - Premium Chair Store

A modern e-commerce website for a premium chair brand built with HTML, CSS, and JavaScript.

## Features

✅ **Product Showcase** - Display 8 different chair types  
✅ **Category Filter** - Filter by Office, Gaming, Lounge chairs  
✅ **Shopping Cart** - Add/remove products from cart  
✅ **Price Display** - Show individual and total prices  
✅ **Responsive Design** - Works on desktop and mobile  
✅ **Smooth Navigation** - Navigate through sections easily  
✅ **Product Details** - Name, price, description, rating  

## Pages & Sections

| Section | What It Contains |
|---------|-----------------|
| **Home (Hero)** | Welcome message and call-to-action |
| **Products** | Product grid with filters and "Add to Cart" |
| **About** | Brand information and features |
| **Contact** | Contact form for customer inquiries |
| **Cart** | Shopping cart modal with total price |

## Product Categories

- **Office Chairs** - 3 products
- **Gaming Chairs** - 3 products  
- **Lounge Chairs** - 2 products

## Folder Structure

```
chair-brand-website/
├── index.html        ← Main page
├── style.css         ← Styling and design
├── script.js         ← Product logic & cart functionality
├── README.md         ← This file
└── .gitignore        ← Git configuration
```

## How to Use

1. **Browse Products** - Scroll through all chairs or use filters
2. **Add to Cart** - Click "Add to Cart" button on any product
3. **View Cart** - Click the cart icon in top-right corner
4. **Remove Items** - Click "Remove" button in cart modal
5. **Checkout** - Click "Checkout" to complete purchase
6. **Contact** - Fill out contact form to send message

## Prices in Indian Rupees (₹)

| Chair | Price |
|-------|-------|
| Executive Pro | ₹8,999 |
| Gaming Throne | ₹12,999 |
| Relax Lounge | ₹6,999 |
| Office Comfort | ₹7,499 |
| Ultra Gaming | ₹15,999 |
| Minimalist Chair | ₹5,499 |
| Boss Executive | ₹9,999 |
| Pro Streamer | ₹13,999 |

## Features Explanation

### 1. Product Filtering
- Click "All", "Office", "Gaming", or "Lounge" to filter
- Products dynamically update
- Active filter button is highlighted

### 2. Shopping Cart
- Click 🛒 icon to open cart
- See all items with quantity and total
- Update total price automatically
- Remove individual items
- Checkout button for purchase confirmation

### 3. Responsive Design
- Works perfectly on phones and tablets
- Navigation adapts to screen size
- Products grid adjusts columns

## Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Flexbox, Grid, Animations
- **JavaScript** - DOM manipulation, event handling
- **No Dependencies** - Pure vanilla code

## How to Deploy

### To GitHub:
```bash
cd chair-brand-website
git init
git add .
git commit -m "ComfortSeats - Chair Brand Website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/chair-brand-website.git
git push -u origin main
```

### To Vercel:
1. Go to vercel.com
2. Click "New Project"
3. Import from GitHub
4. Select this repo
5. Click "Deploy"
6. Your site is LIVE! 🚀

## Live Demo Features

**Before Checkout:**
- View all 8 chairs
- Filter by category
- Add multiple items
- See cart count update
- Calculate total price

**After Checkout:**
- Confirmation message shows
- Cart clears automatically
- Ready for next shopping

## For College Projects

Perfect for:
- Web Development Assignment
- E-commerce Website Project
- JavaScript DOM Manipulation
- Responsive Design Portfolio
- Full-Stack Practice

## Customization Ideas

**Want to add more products?**
```javascript
// Edit the products array in script.js
{
    id: 9,
    name: 'Your Chair Name',
    price: 9999,
    category: 'office', // or 'gaming', 'lounge'
    emoji: '🪑',
    description: 'Your description here',
    rating: '⭐⭐⭐⭐⭐'
}
```

**Want to change colors?**
→ Edit hex colors in style.css
- #667eea = Purple
- #2c3e50 = Dark Blue
- #e74c3c = Red

**Want to add more categories?**
→ Add to category field and update filter buttons

## Browser Support

✅ Chrome (latest)  
✅ Firefox (latest)  
✅ Safari (latest)  
✅ Edge (latest)  

## Performance

- **Load Time**: < 1 second
- **File Size**: ~50KB total
- **Mobile Friendly**: 100% responsive
- **Fast Interactions**: All features instant

## Contact Form Feature

The contact form allows customers to:
- Enter their name
- Enter their email
- Write a message
- Submit for inquiry

*(Backend email not configured - this is frontend only)*

## Shopping Cart Details

**What happens when you add items:**
1. Product added to cart array
2. Cart count in navbar updates
3. Button shows "✓ Added" confirmation
4. Item appears in cart modal

**What happens during checkout:**
1. Total price calculated
2. Confirmation message shown
3. Cart completely emptied
4. Ready for new shopping

## Made With ❤️

**Technologies:** HTML5, CSS3, Vanilla JavaScript  
**For:** College Students, Web Developers, Portfolio Building  
**License:** Open for personal and educational use  

---

**Ready to Go Live? 🚀**
1. Download folder
2. Upload to GitHub (see commands above)
3. Deploy on Vercel (3 clicks!)
4. Share your link
5. Get amazing marks! 📊

**Good luck! 🍀**
