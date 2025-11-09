import React from 'react';
import { motion } from 'framer-motion';


export default function ProgressBar({ value = 0 }) {
return (
<div className="w-full bg-gray-200 rounded-full h-2">
<motion.div
className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-2 rounded-full"
initial={{ width: 0 }}
animate={{ width: `${value}%` }}
transition={{ duration: 0.6 }}
/>
</div>
);
}