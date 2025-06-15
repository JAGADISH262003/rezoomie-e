
import React from 'react';

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-4xl font-bold text-gray-800">{title}</h1>
      <p className="mt-4 text-lg text-gray-500">This page is under construction.</p>
    </div>
  );
};

export default PlaceholderPage;
