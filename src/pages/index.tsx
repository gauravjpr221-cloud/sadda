import Head from "next/head";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-blue-500 to-indigo-900 text-white min-h-screen">
      <Head>
        <title>Welcome to IT Skills Blog</title>
        <meta
          name="description"
          content="Stay updated with the latest trends in IT skills like AI/ML, Cloud Computing, Cybersecurity, DevOps, and more."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Navigation Bar */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center p-6 bg-opacity-80 bg-black"
      >
        <h1 className="text-2xl font-bold">IT Skills Blog</h1>
        <ul className="flex space-x-6">
          <li className="hover:underline cursor-pointer">Home</li>
          <li className="hover:underline cursor-pointer">About</li>
          <li className="hover:underline cursor-pointer">Blogs</li>
          <li className="hover:underline cursor-pointer">Contact</li>
        </ul>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center justify-center text-center py-20"
      >
        <h1 className="text-5xl font-extrabold mb-4">
          Welcome to IT Skills Blog
        </h1>
        <p className="text-lg mb-6">
          Explore trending topics in technology and enhance your skills.
        </p>
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold">
          Get Started
        </button>
      </motion.section>

      {/* Blog Cards */}
      <motion.main
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 py-10"
      >
        {[
          {
            title: "Artificial Intelligence & Machine Learning",
            description:
              "Dive into the world of AI and ML to understand how machines learn and make decisions.",
          },
          {
            title: "Cloud Computing",
            description:
              "Learn about cloud platforms and how they are transforming the IT landscape.",
          },
          {
            title: "Cybersecurity",
            description:
              "Stay ahead with the latest trends in securing digital assets and data.",
          },
          {
            title: "DevOps",
            description:
              "Understand the practices that bring development and operations together.",
          },
          {
            title: "Data Science",
            description:
              "Explore the field of data science and how it drives decision-making.",
          },
        ].map((blog, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white text-black p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
            <p>{blog.description}</p>
          </motion.div>
        ))}
      </motion.main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="bg-black text-white text-center py-6"
      >
        <p>© 2025 IT Skills Blog. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <span className="cursor-pointer">Facebook</span>
          <span className="cursor-pointer">Twitter</span>
          <span className="cursor-pointer">LinkedIn</span>
        </div>
      </motion.footer>
    </div>
  );
}
