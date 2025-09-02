import { motion } from 'motion/react';
import { useState, useEffect, useRef, cloneElement } from 'react';
import { cn } from '../../lib/utils';

export function AnimatedBackground({ 
  children, 
  defaultValue, 
  className, 
  transition,
  ...props 
}) {
  const [activeId, setActiveId] = useState(defaultValue);
  const containerRef = useRef(null);

  useEffect(() => {
    setActiveId(defaultValue);
  }, [defaultValue]);

  const handleClick = (event) => {
    const target = event.target.closest('[data-id]');
    if (target) {
      const id = target.getAttribute('data-id');
      setActiveId(id);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative flex"
      onClick={handleClick}
      {...props}
    >
      <motion.div
        layoutId="activeBackground"
        className={cn('absolute', className)}
        transition={transition || {
          type: 'spring',
          stiffness: 500,
          damping: 30,
        }}
      />
      {children.map((child, index) => 
        cloneElement(child, {
          key: child.props['data-id'] || index,
          'data-checked': child.props['data-id'] === activeId,
        })
      )}
    </div>
  );
}