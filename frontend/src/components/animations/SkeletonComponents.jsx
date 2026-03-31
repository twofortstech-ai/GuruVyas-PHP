import { motion } from 'framer-motion';

// Basic skeleton shimmer
const shimmer = {
  initial: { x: '-100%' },
  animate: { x: '100%' },
};

// Card Skeleton
export const CardSkeleton = ({ className = '' }) => (
  <div className={`bg-white border border-[#E2E8F0] rounded-sm p-6 ${className}`}>
    <div className="animate-pulse">
      <div className="h-12 w-12 bg-gray-200 rounded-sm mb-4"></div>
      <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
    </div>
  </div>
);

// Image Card Skeleton
export const ImageCardSkeleton = ({ className = '' }) => (
  <div className={`bg-white border border-[#E2E8F0] rounded-sm overflow-hidden ${className}`}>
    <div className="animate-pulse">
      <div className="h-48 bg-gray-200"></div>
      <div className="p-6">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-3"></div>
        <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
      </div>
    </div>
  </div>
);

// Profile Skeleton
export const ProfileSkeleton = ({ className = '' }) => (
  <div className={`bg-white border border-[#E2E8F0] rounded-sm p-8 text-center ${className}`}>
    <div className="animate-pulse">
      <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-6"></div>
      <div className="h-5 bg-gray-200 rounded w-1/2 mx-auto mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
      <div className="border-t border-gray-200 pt-4 mt-4">
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
      </div>
    </div>
  </div>
);

// Table Row Skeleton
export const TableRowSkeleton = ({ columns = 5 }) => (
  <tr className="animate-pulse">
    {[...Array(columns)].map((_, i) => (
      <td key={i} className="p-4">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
      </td>
    ))}
  </tr>
);

// Testimonial Skeleton
export const TestimonialSkeleton = ({ className = '' }) => (
  <div className={`bg-white border border-[#E2E8F0] rounded-sm p-6 ${className}`}>
    <div className="animate-pulse">
      <div className="flex space-x-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-4 h-4 bg-gray-200 rounded"></div>
        ))}
      </div>
      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-6"></div>
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
        <div>
          <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-16"></div>
        </div>
      </div>
    </div>
  </div>
);

// Hero Skeleton
export const HeroSkeleton = ({ className = '' }) => (
  <div className={`bg-[#005EAA] py-32 ${className}`}>
    <div className="max-w-7xl mx-auto px-6 animate-pulse">
      <div className="h-4 bg-white/20 rounded w-48 mb-6"></div>
      <div className="h-12 bg-white/20 rounded w-3/4 mb-4"></div>
      <div className="h-12 bg-white/20 rounded w-1/2 mb-6"></div>
      <div className="h-6 bg-white/20 rounded w-2/3 mb-8"></div>
      <div className="flex space-x-4">
        <div className="h-12 bg-white/20 rounded w-40"></div>
        <div className="h-12 bg-white/20 rounded w-40"></div>
      </div>
    </div>
  </div>
);

// Stats Skeleton
export const StatsSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-pulse">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="text-center p-8">
        <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-4"></div>
        <div className="h-12 bg-gray-200 rounded w-24 mx-auto mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-32 mx-auto"></div>
      </div>
    ))}
  </div>
);

// Form Skeleton
export const FormSkeleton = ({ className = '' }) => (
  <div className={`bg-[#F8FAFC] border border-[#E2E8F0] rounded-sm p-8 ${className}`}>
    <div className="animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-8"></div>
      <div className="space-y-6">
        <div>
          <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
          <div className="h-10 bg-gray-200 rounded w-full"></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
            <div className="h-10 bg-gray-200 rounded w-full"></div>
          </div>
          <div>
            <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
            <div className="h-10 bg-gray-200 rounded w-full"></div>
          </div>
        </div>
        <div className="h-12 bg-gray-300 rounded w-full"></div>
      </div>
    </div>
  </div>
);

// Shimmer Loading Effect Component
export const ShimmerLoader = ({ className = '', width = 'w-full', height = 'h-4' }) => (
  <div className={`relative overflow-hidden bg-gray-200 rounded ${width} ${height} ${className}`}>
    <motion.div
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
      variants={shimmer}
      initial="initial"
      animate="animate"
      transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
    />
  </div>
);
