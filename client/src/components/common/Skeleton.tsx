import React from 'react';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({ width = '100%', height = '16px', className, ...props }) => {
  return (
    <div
      className={`animate-pulse rounded-md bg-surface-hover ${className || ''}`}
      style={{ width, height }}
      {...props}
    />
  );
};
