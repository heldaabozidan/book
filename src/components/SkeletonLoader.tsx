
import { motion } from 'framer-motion';
interface SkeletonLoaderProps {
  count?: number;  
}

function SkeletonLoader({ count = 6 }: SkeletonLoaderProps) {
  return (
    <div className="skeleton-grid">
      {[...Array(count)].map((_, i) => (
         <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.05 }}
          className="skeleton-card"
        >
          
        
          <div className="skeleton-image"></div>
          <div className="skeleton-title"></div>
          <div className="skeleton-author"></div>
          </motion.div>
       
      ))}
    </div>
  );
}

 

export default SkeletonLoader;