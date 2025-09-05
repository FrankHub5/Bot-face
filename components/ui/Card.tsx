
import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    icon?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children, className = '', title, icon }) => {
    return (
        <div className={`bg-gray-800 border border-gray-700 rounded-lg shadow-lg ${className}`}>
            {title && (
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
                    <div className="flex items-center gap-3">
                        {icon && <span className="text-cyan-400">{icon}</span>}
                        <h3 className="text-lg font-semibold text-gray-200">{title}</h3>
                    </div>
                </div>
            )}
            <div className="p-4">
                {children}
            </div>
        </div>
    );
};

export default Card;
