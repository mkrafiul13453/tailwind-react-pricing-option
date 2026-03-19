import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({ pricing }) => {
    console.log(pricing);
    return (
        <div className="border border-gray-200 rounded-lg p-8 font-sans shadow-sm bg-white">
            {/* Icon/Logo Placeholder */}
            <div className=" bg-sky-300 rounded-lg flex items-center justify-center mb-6">
                <span className="text-white text-2xl font-bold italic">{pricing.name} Package</span>
            </div>

            {/* Header */}
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {pricing.name}
            </h2>

            {/* Description */}
            <p className="text-gray-700 text-lg leading-snug mb-10">
                {pricing.description}
            </p>
            {
                pricing.features.map((feature , index )=> <PricingFeature key={index} feature={feature}></PricingFeature>)
            }

            {/* Pricing */}
            <div className="mb-8">
                <div className="flex items-baseline flex-wrap">
                    <span className="text-4xl font-bold text-gray-900">{pricing.price}</span>
                    <span className="text-2xl font-bold text-gray-900 ml-2">incl. GST</span>
                </div>
                <p className="text-gray-600 mt-2 text-lg">Billed monthly.</p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4">
                <button className=" w-32 border-2 border-gray-900 rounded-full font-bold text-gray-900 hover:bg-gray-50 transition-colors text-lg">
                    Free trial
                </button>
                <button className=" w-32 p-2 bg-[#3b66ff] text-white rounded-full font-bold hover:bg-blue-700 transition-colors text-lg">
                    Buy now
                </button>
            </div>
        </div>
    );
};

export default PricingCard;