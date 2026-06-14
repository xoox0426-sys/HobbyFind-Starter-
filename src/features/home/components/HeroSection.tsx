'use client';

import { motion } from 'framer-motion';

import { CATEGORIES } from '@/constants/categories';
import { HeroCategoryCard } from '@/features/home/components/HeroCategoryCard';

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function HeroSection() {
  return (
    <motion.section
      className="mx-auto mt-8 max-w-7xl rounded-3xl bg-neutral-100 px-6 py-12 md:py-16"
      initial="hidden"
      animate="visible"
      variants={heroContainerVariants}
    >
      <motion.div className="text-center" variants={heroItemVariants}>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-800 md:text-5xl">
          새로운 취미를 발견해보세요.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-600 md:text-lg">
          운동형, 지능형, 예술형 취미를 한곳에서 쉽고 편하게 탐색할 수 있습니다.
        </p>
      </motion.div>

      <motion.div
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        variants={heroContainerVariants}
      >
        {CATEGORIES.map((category) => (
          <motion.div key={category.id} variants={heroItemVariants}>
            <HeroCategoryCard category={category} />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
