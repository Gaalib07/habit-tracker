import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

const InfoPage = ({ title, intro, children }) => {
  return (
    <section className="bg-[#f9fefb] px-4 py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-[#065f46]">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-gray-600 max-w-2xl">
          {intro}
        </p>
        <div className="mt-10 space-y-6">{children}</div>
      </motion.div>
    </section>
  );
};

export const InfoCard = ({ title, children }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-green-100 p-6 md:p-8">
      <h2 className="text-xl font-bold text-[#065f46]">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-gray-700">
        {children}
      </div>
    </div>
  );
};

export const InfoButton = ({ to, children }) => {
  return (
    <Link
      to={to}
      className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
    >
      {children}
    </Link>
  );
};

export default InfoPage;
