
import { Link } from "react-router-dom";
import { GraduationCap, BookOpen, ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#172554] px-4 pt-9 pb-5 text-white sm:px-8 sm:pt-12 sm:pb-6 md:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-7 pb-8 sm:grid-cols-2 sm:gap-10 sm:pb-10 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 w-10 h-10 rounded-lg flex items-center justify-center">
                <GraduationCap size={26} />
              </div>

              <h2 className="text-xl font-bold">
                Exam<span className="text-blue-400">Saathi</span>
              </h2>
            </Link>

            <p className="text-blue-100/80 text-sm leading-relaxed mt-5 max-w-xs">
              Your learning companion for Class 10th and 12th board exam
              preparation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-5">Quick Links</h3>

            <ul className="space-y-3 text-sm text-blue-100/80">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/class10" className="hover:text-white transition">
                  Class 10
                </Link>
              </li>
              <li>
                <Link to="/class12" className="hover:text-white transition">
                  Class 12
                </Link>
              </li>
              <li>
                <Link to="/guide" className="hover:text-white transition">
                  Study Guide
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-lg mb-5">Resources</h3>

            <ul className="space-y-3 text-sm text-blue-100/80">
              <li>
                <Link
                  to="/class10/bihar/subjects"
                  className="hover:text-white transition"
                >
                  Study Materials
                </Link>
              </li>
              <li>
                <Link
                  to="/class10/bihar/previous-papers"
                  className="hover:text-white transition"
                >
                  Previous Year Papers
                </Link>
              </li>
              <li>
                <Link
                  to="/class10/bihar/mock-test"
                  className="hover:text-white transition"
                >
                  Mock Tests
                </Link>
              </li>
              <li>
                <Link
                  to="/class10/bihar/syllabus"
                  className="hover:text-white transition"
                >
                  Syllabus
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-5">Our Platform</h3>

            <p className="text-blue-100/80 text-sm leading-relaxed">
              ExamSaathi brings learning resources and exam preparation
              tools together in one place.
            </p>

            <Link
              to="/guide"
              className="inline-flex items-center gap-2 text-blue-300 hover:text-white text-sm font-semibold mt-5 transition"
            >
              Explore Guides
              <BookOpen size={16} />
            </Link>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-300/20 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-blue-100/70 text-sm text-center">
            © {new Date().getFullYear()} ExamSaathi. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-sm text-blue-100/80 hover:text-white transition cursor-pointer"
          >
            Back to top
            <ArrowUp size={16} />
          </button>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
