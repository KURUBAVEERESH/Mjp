import Navbar from "./Navbar";
import Footer from "./Footer";
import { motion } from "framer-motion";
import { FaLeaf, FaBullseye, FaRocket } from "react-icons/fa"; // icons

function About() {
  return (
    <>
      <Navbar />

      {/* Background */}
      <div className="bg-gradient-to-b from-green-50 to-gray-100 min-h-screen px-4 py-12 font-sans">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-10 md:p-14">
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-extrabold mb-8 text-green-700 text-center"
          >
            About Our 🌍 Eco Avatar
          </motion.h1>

          {/* Intro */}
          <p className="mb-10 text-lg text-gray-700 leading-relaxed text-center">
            Our project combines{" "}
            <span className="font-semibold text-green-600">sustainability</span>{" "}
            with
            <span className="font-semibold text-green-600">
              {" "}
              gamification
            </span>{" "}
            to encourage better environmental habits. Small actions can lead to
            big change — and we're bringing that concept to life with your own
            digital avatar.
          </p>

          {/* Sections */}
          <div className="space-y-12">
            {/* How It Works */}
            <section className="flex items-start gap-5">
              <div className="p-4 bg-green-100 rounded-full text-green-700">
                <FaLeaf size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-3 text-green-700">
                  How It Works
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Every user gets a unique avatar that reflects their real-life
                  environmental impact. If you make eco-friendly choices — like
                  recycling, reducing car usage, or saving electricity — your
                  avatar becomes healthier, faster, and more vibrant.
                </p>
                <p className="mt-3 text-gray-700 leading-relaxed">
                  On the other hand, if your carbon footprint increases through
                  unsustainable practices, your avatar will become thinner,
                  weaker, or slower, reflecting the toll of environmental harm.
                </p>
              </div>
            </section>

            {/* Our Goal */}
            <section className="flex items-start gap-5">
              <div className="p-4 bg-green-100 rounded-full text-green-700">
                <FaBullseye size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-3 text-green-700">
                  Our Goal
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  We aim to create awareness about climate change and personal
                  responsibility through interactive feedback. By visualizing
                  the impact of your daily choices, we hope to inspire more
                  sustainable living in a fun and engaging way.
                </p>
              </div>
            </section>

            {/* What's Next */}
            <section className="flex items-start gap-5">
              <div className="p-4 bg-green-100 rounded-full text-green-700">
                <FaRocket size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-3 text-green-700">
                  What's Next?
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  In future updates, we plan to add challenges, leaderboards,
                  and community goals so users can work together to build a
                  greener world.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;
