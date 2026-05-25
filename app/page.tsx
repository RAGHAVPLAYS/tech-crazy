export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">

      {/* Background Glow */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,#7c3aed22,transparent_30%),radial-gradient(circle_at_bottom_right,#06b6d422,transparent_30%)] pointer-events-none"></div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 flex items-center justify-center text-black font-bold">
              TC
            </div>

            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tech Crazy
            </h1>
          </div>

          <div className="hidden md:flex gap-8">
            <a href="#home" className="hover:text-cyan-400">Home</a>
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#services" className="hover:text-cyan-400">Services</a>
            <a href="#shop" className="hover:text-cyan-400">Shop</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative py-28 px-6"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-cyan-400/30 text-cyan-300 text-sm mb-6">
              Premium Tech & Gaming Deals
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              The Future Of
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Tech Shopping
              </span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed max-w-xl mb-8">
              Discover premium gaming gadgets, smart accessories,
              RGB setups and trending Amazon products curated
              for gamers and tech lovers.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="#shop"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:scale-105 transition"
              >
                Explore Products
              </a>

              <a
                href="#contact"
                className="px-8 py-4 rounded-2xl border border-white/20 hover:border-cyan-400 transition"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Hero Card */}
          <div className="relative flex justify-center">

            <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-full"></div>

            <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[32px] p-8 max-w-md w-full">

              <div className="aspect-square rounded-3xl bg-gradient-to-br from-cyan-500 via-purple-500 to-pink-500 p-[2px]">

                <div className="w-full h-full rounded-3xl bg-black flex items-center justify-center text-center p-10">

                  <div>
                    <div className="text-7xl mb-4">🎮</div>

                    <h3 className="text-3xl font-bold mb-3">
                      Gaming Essentials
                    </h3>

                    <p className="text-gray-400">
                      Keyboards, gaming mice, headphones,
                      RGB setups and more.
                    </p>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="py-24 px-6"
      >
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            About Tech Crazy
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto">
            Tech Crazy is your destination for premium gaming and
            technology recommendations. We help users discover
            the best Amazon and online products.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            {[
              {
                title: "Premium Products",
                icon: "⚡",
                text: "Only top-rated and trending products."
              },
              {
                title: "Gaming Focused",
                icon: "🎮",
                text: "Built for gamers and creators."
              },
              {
                title: "Trusted Deals",
                icon: "🔥",
                text: "Find the best online offers."
              }
            ].map((item, index) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition"
              >

                <div className="text-5xl mb-4">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400">
                  {item.text}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="py-24 px-6 bg-white/5"
      >

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent inline-block">
              Our Services
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              "Amazon Product Promotion",
              "Gaming Gear Recommendations",
              "Tech Reviews",
              "Affiliate Marketing"
            ].map((service, index) => (

              <div
                key={index}
                className="bg-black/50 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 transition"
              >

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 mb-6 flex items-center justify-center text-black font-bold">
                  {index + 1}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {service}
                </h3>

                <p className="text-gray-400 text-sm">
                  Professional solutions for gamers and tech lovers.
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* Shop */}
      <section
        id="shop"
        className="py-24 px-6"
      >

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <h2 className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              Featured Products
            </h2>

            <p className="text-gray-400 mt-3">
              Trending products loved by gamers.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              {
                name: "RGB Gaming Keyboard",
                price: "₹2,999",
                emoji: "⌨️"
              },
              {
                name: "Gaming Headset",
                price: "₹4,499",
                emoji: "🎧"
              },
              {
                name: "Gaming Mouse",
                price: "₹1,999",
                emoji: "🖱️"
              }
            ].map((product, index) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-2 transition"
              >

                <div className="h-64 flex items-center justify-center text-8xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10">
                  {product.emoji}
                </div>

                <div className="p-8">

                  <h3 className="text-2xl font-bold mb-3">
                    {product.name}
                  </h3>

                  <p className="text-cyan-400 text-xl font-bold mb-6">
                    {product.price}
                  </p>

                  <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold">
                    Buy Now
                  </button>

                </div>
              </div>

            ))}

          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-24 px-6 bg-white/5"
      >

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Contact Us
          </h2>

          <p className="text-gray-400 text-lg mb-12">
            Reach out for collaborations and promotions.
          </p>

          <div className="bg-black/50 border border-white/10 rounded-[32px] p-10">

            <div className="grid md:grid-cols-2 gap-6">

              <input
                type="text"
                placeholder="Your Name"
                className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            <textarea
              placeholder="Your Message"
              rows={6}
              className="w-full mt-6 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
            ></textarea>

            <button className="mt-8 px-10 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-black font-black">
              Send Message
            </button>

            <div className="mt-10 text-gray-400">
              <p>Email: raghavsward22@gmail.com</p>
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-gray-500">
        © 2026 Tech Crazy. All rights reserved.
      </footer>

    </div>
  );
}