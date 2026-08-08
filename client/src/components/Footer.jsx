import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";



function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold mb-3">
              AI Blog Platform
            </h2>

            <p className="text-gray-400 leading-6">
              Discover insightful articles on AI, Technology, Finance,
              Startup, Lifestyle and Programming.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <a
                href="/"
                className="hover:text-white transition"
              >
                Home
              </a>

              <a
                href="/blog"
                className="hover:text-white transition"
              >
                Blogs
              </a>

              <a
                href="/login"
                className="hover:text-white transition"
              >
                Login
              </a>

              <a
                href="/register"
                className="hover:text-white transition"
              >
                Register
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Categories
            </h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <span>Technology</span>
              <span>ALL</span>
              <span>Finance</span>
              <span>Startup</span>
              <span>Lifestyle</span>
            </div>
          </div>

        </div>

           {/* Follow Us */}
        <div className="mt-6">

          <h3 className="text-lg font-semibold mb-4">
            Follow Us
          </h3>

          <div className="flex justify-center gap-5">

            <a
              href="#"
              className="text-gray-400 hover:text-white text-2xl transition"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 text-2xl transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="#"
              className="text-gray-400 hover:text-pink-400 text-2xl transition"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="text-gray-400 hover:text-sky-400 text-2xl transition"
            >
              <FaTwitter />
            </a>

          </div>
        </div>


        {/* Bottom */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center">

          <p className="text-gray-400">
            © 2026 AI Blog Application. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-sm mt-2">
            Built with React & Node.js
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;