import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';

const PricingOption = ({ pricingPromise }) => {
    const pricingData = use(pricingPromise);
    // console.log(pricingData);
    return (
        
        <div className='max-w-7xl mx-auto'>
            <h2 className='text-5xl text-center m-12'>Get our membership</h2>
            <div className='grid sm:grid-cols-1 md:grid-cols-3 gap-7'>
                {
                    pricingData.map(pricing => <PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
                }
            </div>
        </div>
    );
};

export default PricingOption;