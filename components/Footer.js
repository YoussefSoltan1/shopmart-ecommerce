export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-5 gap-10 text-sm text-gray-600">
        
        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-black text-white w-8 h-8 flex items-center justify-center rounded">
              S
            </div>
            <span className="font-semibold text-black">
              ShopMart
            </span>
          </div>

          <p className="mb-4">
            Your one-stop destination for the latest technology,
            fashion, and lifestyle products. Quality guaranteed
            with fast shipping and excellent customer service.
          </p>

          <p>123 Shop Street, October City, DC 12345</p>
          <p>(+20) 01093333333</p>
          <p>support@shopmart.com</p>
        </div>

        {/* Shop */}
        <div>
          <h4 className="font-semibold text-black mb-4">
            SHOP
          </h4>
          <ul className="space-y-2">
            <li>Electronics</li>
            <li>Fashion</li>
            <li>Home & Garden</li>
            <li>Sports</li>
            <li>Deals</li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h4 className="font-semibold text-black mb-4">
            CUSTOMER SERVICE
          </h4>
          <ul className="space-y-2">
            <li>Contact Us</li>
            <li>Help Center</li>
            <li>Track Your Order</li>
            <li>Returns & Exchanges</li>
            <li>Size Guide</li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h4 className="font-semibold text-black mb-4">
            ABOUT
          </h4>
          <ul className="space-y-2">
            <li>About shopmart</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Investor Relations</li>
            <li>Sustainability</li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="font-semibold text-black mb-4">
            POLICIES
          </h4>
          <ul className="space-y-2">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Cookie Policy</li>
            <li>Shipping Policy</li>
            <li>Refund Policy</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}